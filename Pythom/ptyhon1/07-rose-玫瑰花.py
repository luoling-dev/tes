import turtle

# 只用一个画笔，和视频效果100%一致
t = turtle.Turtle()
t.speed(0)  # 最快速度
turtle.bgcolor("white")  # 白色背景，和视频一样

# 1. 画玫瑰花瓣（核心螺旋逻辑）
t.color("red")
for i in range(360):
    t.forward(200 * (1 - i / 360))
    t.left(59)

# 2. 画弯曲花杆
t.right(90)
t.pensize(5)
t.color("green")
for i in range(60):
    t.forward(5)
    t.right(2)

# 3. 画叶子
for i in range(40):
    t.forward(4)
    t.right(2)

# 保持窗口打开，防止一闪而过
turtle.done()