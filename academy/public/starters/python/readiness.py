def average(values):
    return sum(values) / len(values)


readings = [18, 20, 80, 22]
within_range = [value for value in readings if value <= 30]
print(within_range)
print(average(within_range))
