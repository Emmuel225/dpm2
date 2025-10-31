body {
    font-family: Arial, sans-serif;
    background-color: #f4f4f9;
    margin: 0;
    padding: 0;
}

/* Style the container class to center its content */
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    /* Top margin for spacing */
    margin-top: 50px; 
}

h1 {
    color: #333;
}

/* Style the color-box id */
#color-box {
    /* Fixed width and height */
    width: 200px; 
    height: 200px;
    /* Default background color */
    background-color: #3498db; 
    border: 3px solid #333;
    border-radius: 10px;
    margin-bottom: 20px;
    /* Adding a transition for a smoother color change effect */
    transition: background-color 0.4s ease;
}

/* Style the change-color-btn id */
#change-color-btn {
    padding: 10px 20px;
    font-size: 16px;
    color: white;
    background-color: #e74c3c; /* Red color for visual appeal */
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

#change-color-btn:hover {
    background-color: #c0392b; /* Darker red on hover */
}