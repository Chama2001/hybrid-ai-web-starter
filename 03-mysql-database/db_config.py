import mysql.connector
from mysql.connector import Error

def create_server_connection(host_name, user_name, user_password, db_name):
    connection = None
    try:
        # 1. Establish connection to the MySQL server
        connection = mysql.connector.connect(
            host=host_name,
            user=user_name,
            passwd=user_password,
            database=db_name
        )
        print("Successfully connected to the MySQL Database! ✅")
    except Error as err:
        print(f"Error: '{err}' ❌")
    
    return connection

# Note for Developers:
# Call this function from your Flask backend (app.py) to save user data, 
# AI responses, or application settings securely.

# Example Usage:
# if __name__ == '__main__':
#     connection = create_server_connection("localhost", "root", "your_password", "hybrid_ai_db")
