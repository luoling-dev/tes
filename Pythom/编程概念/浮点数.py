# PI = 3.14
# print(PI)

# num = .123
# print(num)

# 科学计数法
# PI = 3.14e2
# print(PI)

# PI = 3.14e-2
# print(PI)

import sys

print(sys.getfloat_info)

total_price = 9.9
count = 3
unit_price = total_price / count
print(unit_price)

from decimal import Decimal
total_price = Decimal('9.9')
count = Decimal('3')
unit_price = total_price / count
print(unit_price)