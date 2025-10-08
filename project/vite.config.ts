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
        t.penup()
        # Go to the starting point on the first spoke for this radius
        start_angle_rad = math.radians(spoke_angles[0])
        start_x = center_x + radius * math.cos(start_angle_rad)
        start_y = center_y + radius * math.sin(start_angle_rad)
        t.goto(start_x, start_y)
        t.pendown()
        
        # Draw curved arcs between each spoke
        for i in range(len(spoke_angles)):
            # Calculate the end point of the current arc on the next spoke
            angle2_rad = math.radians(spoke_angles[(i + 1) % len(spoke_angles)])
            p2_x = center_x + radius * math.cos(angle2_rad)
            p2_y = center_y + radius * math.sin(angle2_rad)

            # Calculate the distance (chord length) to the next point
            distance = t.distance(p2_x, p2_y)

            # Point towards the next point and turn to create the curve
            heading = t.towards(p2_x, p2_y)
            t.setheading(heading)
            # The angle of the turn determines the sag of the web.
            # A 90-degree turn would make a semicircle; we want less than that.
            turn_angle_degrees = 55
            t.right(turn_angle_degrees)

            # Based on the chord length (distance) and turn angle, calculate
            # the radius and extent of the arc needed to connect the points.
            turn_angle_rad = math.radians(turn_angle_degrees)
            arc_radius = distance / (2 * math.sin(turn_angle_rad))
            arc_angle = 2 * turn_angle_degrees

            # Draw the curved arc. This should land precisely on the next point.
            t.circle(arc_radius, arc_angle)

    # --- Finish ---
    screen.exitonclick()

if __name__ == "__main__":
    draw_spiderman()