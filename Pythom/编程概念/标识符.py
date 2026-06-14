# 从re模块导入A（虽然未使用）
from re import A

# 定义猫的名字为tom
cat = "tom"
# 打印猫的名字
print(cat)

# 定义第二只猫的名字为jerry
cat2 = "jerry"
# 打印第二只猫的名字
print(cat2)

# 定义第三只猫的名字为lucy
cat_ = "lucy"
# 打印第三只猫的名字
print(cat_)

# 注释掉的无效标识符（数字开头）
# 7eleven = 100
# 注释掉的打印
# print(7eleven)

# 定义有效的标识符eleven7
eleven7 =100
# 打印eleven7的值
print(eleven7)

# 定义以下划线开头的标识符
_7eleven = 100
# 打印_7eleven的值
print(_7eleven)

# 定义小写age
age = 17
# 定义大写Age
Age = 18
# 定义全大写AGE
AGE = 19
# 打印age的值
print("age:", age)
# 打印Age的值
print("Age:", Age)
# 打印AGE的值
print("AGE", AGE)

# 导入keyword模块
import keyword
# 打印关键字列表
print(keyword.kwlist)

# 定义Ture变量（注意拼写错误，应为True）
Ture = "真"
# 打印Ture的值
print(Ture)