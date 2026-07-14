num = int(input("Enter number: "))

if num % 2 == 0:
    print("Even")
else:
    print("Odd")



    age = 22

if age >= 18:
    if age >= 21:
        print("Can enter")
        
        num_string = '12'
num_integer = 23

print("Data type of num_string before Type Casting:",type(num_string))

# explicit type conversion
num_string = int(num_string)

print("Data type of num_string after Type Casting:",type(num_string))

num_sum = num_integer + num_string

print("Sum:",num_sum)
print("Data type of num_sum:",type(num_sum))
