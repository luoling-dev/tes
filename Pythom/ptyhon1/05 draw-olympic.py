import turtle



#绘制第一个圈
turtle.width(10)
turtle.color("blue")
turtle.circle(50)

#绘制第二个圈
turtle.penup()
turtle.goto(120,0)
turtle.pendown()
turtle.color("black")
turtle.circle(50)

#绘制第三个圈
turtle.penup()
turtle.goto(240,0)
turtle.pendown()
turtle.color("red")
turtle.circle(50)

#绘制第四个圈
turtle.penup()
turtle.goto(60,-60)
turtle.pendown()
turtle.color("yellow")
turtle.circle(50)

#绘制第五个圈
turtle.penup()
turtle.goto(180,-60)
turtle.pendown()
turtle.color("green")
turtle.circle(50)





turtle.done()
