# main.py
# This is the starting point for our Mali Hub backend server.
# We will use Flask, a popular and lightweight Python web framework.

from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, date
import os

# --- 1. INITIAL SETUP ---
# Initialize the Flask application
app = Flask(__name__)

# Configure the database. For now, we use SQLite, which is a simple file-based database.
# In a real production environment, we would switch this to PostgreSQL.
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'malihub.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize the database extension
db = SQLAlchemy(app)


# --- 2. DATABASE MODELS ---
# We define what our data looks like. These Python classes will be turned into database tables.

class User(db.Model):
    """
    Represents a user in our application.
    """
    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False) # We will store a hashed password, not the real one.
    
    # This creates a relationship, allowing us to easily access all transactions for a user.
    transactions = db.relationship('Transaction', backref='user', lazy=True, cascade="all, delete-orphan")

    def __repr__(self):
        return f'<User {self.full_name}>'

class Transaction(db.Model):
    """
    Represents a single financial transaction (either income or an expense).
    """
    id = db.Column(db.Integer, primary_key=True)
    description = db.Column(db.String(200), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    # 'income' or 'expense'
    transaction_type = db.Column(db.String(10), nullable=False) 
    # e.g., 'Food', 'Transport' for expenses
    category = db.Column(db.String(50), nullable=True) 
    date = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    
    # This links the transaction to a specific user.
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)

    def __repr__(self):
        return f'<Transaction {self.description} {self.amount}>'


# --- 3. API ENDPOINTS ---
# These are the URLs our website/app will communicate with.

@app.route('/')
def index():
    """
    A simple welcome message to show that our server is running.
    """
    return "Welcome to the Mali Hub Backend!"

@app.route('/api/dashboard/<int:user_id>')
def get_dashboard_data(user_id):
    """
    This is the main endpoint for the dashboard.
    It now fetches and calculates data from the database for the specified user.
    """
    user = User.query.get_or_404(user_id)
    
    # --- CALCULATIONS ---
    # Calculate current balance (sum of all transactions)
    total_income = sum(t.amount for t in user.transactions if t.transaction_type == 'income')
    total_expenses = sum(t.amount for t in user.transactions if t.transaction_type == 'expense')
    current_balance = total_income - total_expenses

    # Calculate monthly totals
    today = date.today()
    monthly_income = sum(t.amount for t in user.transactions if t.transaction_type == 'income' and t.date.month == today.month and t.date.year == today.year)
    monthly_expenses = sum(t.amount for t in user.transactions if t.transaction_type == 'expense' and t.date.month == today.month and t.date.year == today.year)

    # Get recent transactions (last 4)
    recent_transactions_query = sorted(user.transactions, key=lambda t: t.date, reverse=True)[:4]
    recent_transactions = [
        {
            "id": t.id,
            "description": t.description,
            "amount": t.amount if t.transaction_type == 'income' else -t.amount,
            "type": t.transaction_type,
            "category": t.category,
            "date": t.date.strftime('%Y-%m-%d')
        } for t in recent_transactions_query
    ]

    # Calculate spending by category for the current month
    spending_by_category = {}
    monthly_expense_transactions = [t for t in user.transactions if t.transaction_type == 'expense' and t.date.month == today.month and t.date.year == today.year]
    for t in monthly_expense_transactions:
        if t.category:
            spending_by_category[t.category] = spending_by_category.get(t.category, 0) + t.amount

    # --- COMPILE FINAL DATA ---
    dashboard_data = {
        "user_name": user.full_name,
        "current_balance": current_balance,
        "monthly_income": monthly_income,
        "monthly_expenses": monthly_expenses,
        "recent_transactions": recent_transactions,
        "spending_by_category": spending_by_category
    }
    
    return jsonify(dashboard_data)

# --- 4. HELPER FUNCTION TO ADD DEMO DATA ---
def add_demo_data():
    """
    Adds a sample user and transactions to the database if it's empty.
    """
    # Check if a user already exists
    if User.query.first() is None:
        print("Database is empty. Adding demo data...")
        # Create a sample user
        # In a real app, the password would be properly hashed
        demo_user = User(full_name="Aisha N.", email="aisha@example.com", password_hash="securepassword")
        db.session.add(demo_user)
        
        # Create sample transactions
        transactions = [
            Transaction(description="Salary", amount=2500000, transaction_type="income", date=datetime(2025, 7, 15), user=demo_user),
            Transaction(description="Rent", amount=500000, transaction_type="expense", category="Bills", date=datetime(2025, 7, 10), user=demo_user),
            Transaction(description="Groceries", amount=150000, transaction_type="expense", category="Food", date=datetime(2025, 7, 12), user=demo_user),
            Transaction(description="Cafe Javas", amount=50000, transaction_type="expense", category="Food", date=datetime(2025, 7, 14), user=demo_user),
            Transaction(description="Transport", amount=150000, transaction_type="expense", category="Transport", date=datetime(2025, 7, 1), user=demo_user),
            Transaction(description="Shopping", amount=150000, transaction_type="expense", category="Shopping", date=datetime(2025, 7, 5), user=demo_user)
        ]
        
        db.session.bulk_save_objects(transactions)
        db.session.commit()
        print("Demo data added.")
    else:
        print("Database already contains data.")


# This part allows us to run the server directly from the command line.
if __name__ == '__main__':
    with app.app_context():
        # This command will create the database tables if they don't exist yet.
        db.create_all()
        # This will add our demo user and transactions if the DB is new.
        add_demo_data()
    # This starts the server.
    app.run(debug=True)
