import turtle    #导入turtle包

turtle.showturtle()     #   显示箭头(海龟)
turtle.write("hellp word")   # 写字
turtle.forward(300)  # 向前走300步
turtle.color("red") # 设置颜色为红色
turtle.left(90)    # 向左转90度
turtle.forward(300) # 向前走100步
turtle.goto(0,50) # 直接跳转到坐标(0,50)
turtle.goto(0,0) # 直接跳转到坐标(0,0)

turtle.penup() # 抬起画笔
turtle.goto(0,300) # 直接跳转到坐标(0,300)
turtle.pendown() # 落下画笔

turtle.circle(100) # 画一个半径100的园





turtle.done()   # 结束(保持窗口存在)
