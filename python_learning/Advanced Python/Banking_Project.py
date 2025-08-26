# Build a Banking App
# Class Based
# Withdrawal and deposit
# write the transaction to a python file

class Bank:
    def __init__ (self, initial_balance=0):
        self.balance = initial_balance
    def withdraw(self, amount):
        if amount <= self.balance:
            self.balance -= amount
            print(f"Amount of {amount} withdrawn from the bank")
            with open('statements.txt', 'a') as file:
                file.write(f"- Amount of {amount} withdrawn from the bank\n")
        else:
            print("Please enter a lesser amount")

    def deposit(self, amount):
        self.balance += amount
        print(f"Amount of {amount} deposited to the bank")
        with open('statements.txt', 'a') as file:
            file.write(f"+ Amount of {amount} withdrawn from the bank\n")

    def checkBalance(self):
        print(f"Your balance: {self.balance}")

print("Write 'quit' to exit...")
obj = Bank()
while True:
    choice = input("Enter 'w' - withdraw  &  'd' - deposit: ")
    if choice == 'quit':
        break
    if choice != 'w' and choice != 'd':
        print("Enter the correct letter")
        continue

    amount = input("Enter the Amount: ")
    if choice == 'quit':
        break
    try:
        money = int(amount)
    except:
        print("Execption occured, please enter numbers in amount")
        continue

    if choice == 'w':
        obj.withdraw(money)
    else:
        obj.deposit(money)

    flag = input("Do you want to print the existing balance ? (yes or no)  : ")

    if flag != 'y' and flag != 'n':
        print("Balance can't be dispalyed")
    elif flag == 'y':
        obj.checkBalance()

