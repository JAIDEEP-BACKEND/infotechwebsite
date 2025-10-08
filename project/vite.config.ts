import turtle
import math

def draw_spiderman():
    """
    Draws a stylized Spider-Man mask using the Python turtle library.
    """
    # --- Setup Screen and Turtle ---
    screen = turtle.Screen()
    screen.title("Spider-Man Turtle Drawing")
    screen.setup(width=600, height=600)
    screen.bgcolor("#b71c1c")  # A dark red background color

    t = turtle.Turtle()
    t.speed(0)  # Set speed to maximum
    t.hideturtle()
    
    # --- 1. Draw the Head ---
    t.penup()
    t.goto(0, -200)
    t.pendown()
    t.color("black", "red")
    t.pensize(5)
    t.begin_fill()
    t.circle(200)
    t.end_fill()

    # --- 2. Draw the Eyes ---
    def draw_eye(x_pos, y_pos, heading):
        """
        Draws one of Spider-Man's eyes.
        - x_pos, y_pos: The starting coordinates for the eye.
        - heading: The initial direction for the turtle to face.
        """
        t.penup()
        t.goto(x_pos, y_pos)
        t.setheading(heading)
        t.pendown()
        t.color("black", "white")
        t.pensize(10)
        t.begin_fill()
        # Draw the curved top of the eye
        t.forward(30)
        t.circle(40, 100)
        # Draw the pointed bottom of the eye
        t.circle(200, 30)
        t.end_fill()

    # Draw left eye
    draw_eye(-110, 80, 135)
    # Draw right eye
    draw_eye(110, 80, 45)

    # --- 3. Draw the Web Pattern ---
    center_x, center_y = 0, 50
    t.color("black")
    t.pensize(3)

    # A. Draw the radial web lines (spokes)
    spoke_angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
    for angle in spoke_angles:
        t.penup()
        t.goto(center_x, center_y)
        t.setheading(angle)
        t.pendown()
        t.forward(250)

    # B. Draw the connecting web arcs
    radii = [40, 80, 120, 160, 200]
    for radius in radii:
        # Go to the starting point of the circle arc
        t.penup()
        start_angle_rad = math.radians(spoke_angles[0])
        start_x = center_x + radius * math.cos(start_angle_rad)
        start_y = center_y + radius * math.sin(start_angle_rad)
        t.goto(start_x, start_y)
        t.pendown()
        
        # Draw small arcs between each spoke
        for i in range(len(spoke_angles)):
            angle1_rad = math.radians(spoke_angles[i])
            angle2_rad = math.radians(spoke_angles[(i + 1) % len(spoke_angles)])

            p1_x = center_x + radius * math.cos(angle1_rad)
            p1_y = center_y + radius * math.sin(angle1_rad)
            
            p2_x = center_x + radius * math.cos(angle2_rad)
            p2_y = center_y + radius * math.sin(angle2_rad)

            # Point towards the next point on the circle
            heading = t.towards(p2_x, p2_y)
            # Calculate distance to create the arc
            distance = t.distance(p2_x, p2_y)

            # Turn slightly to create the "sagging" web effect
            t.setheading(heading)
            t.right(30) 
            t.forward(distance * 1.15)
            
            # Go to the next point to start the next arc correctly
            t.penup()
            t.goto(p2_x, p2_y)
            t.pendown()

    # --- Finish ---
    screen.exitonclick()

if __name__ == "__main__":
    draw_spiderman()