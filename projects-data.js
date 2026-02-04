// Data for all portfolio projects
// Images are mapped based on the provided folder structure

const projectsData = [
    // --- INDUSTRY & INTERNSHIP ---
    {
        id: "industry-1",
        category: "industry",
        title: "Industrial Robotics Deployment",
        problem: "Automating payload transport in high-traffic warehouses.",
        solution: "Deployed AMRs with custom navigation stack and fleet management.",
        tech: ["ROS2", "Lidar", "C++", "Docker"],
        folder: "internship_industrial_projects",
        images: [
            "internship.jpeg",
            "internship_2.jpeg.jpeg"
        ]
    },
    {
        id: "industry-2",
        category: "industry",
        title: "Custom Robotic Arm Mechanism",
        problem: "Cost-prohibitive standard arms for specific light-load tasks.",
        solution: "Designed and fabricated 5-DOF arm with custom gearboxes.",
        tech: ["Python", "AI Models", "Inverse Kinematics", "Embedded C/C++", "Servo Motors", "Robotics Control"],
        folder: "robotic_arm",
        images: ["arm1.jpg", "arm2.jpg", "arm3.jpg"],
        link: "https://www.linkedin.com/posts/santhosh-k-a30502309_robotics-ros-gazebo-activity-7400520497307799552-pTkt?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE6QH0QBmYWeY8DzQ9ysbAz0eR_QOoe0Xlw"
    },
    {
        id: "industry-3",
        category: "industry",
        title: "Drone Tracking System",
        problem: "Lack of real-time telemetry for swarm operations.",
        solution: "Built a centralized tracking dashboard with RF data fusion.",
        tech: ["Python", "React", "RF Modules", "Real-Time Data Processing", "System Integration"],
        folder: "internship_industrial_projects",
        images: [
            "internship_3.jpeg.jpeg",
            "internship_4.jpeg.jpeg"
        ]
    },


    // --- SIDE PROJECTS ---
    {
        id: "side-1",
        category: "side",
        title: "AI Smart Agriculture Drone",
        problem: "Inefficient manual crop monitoring.",
        solution: "Autonomous drone for disease detection using CV.",
        tech: ["Python", "OpenCV", "DroneKit", "Autonomous Navigation", "Computer Vision"],
        folder: "agri_drone",
        images: ["drone1.jpg", "drone2.jpg", "drone3.jpg", "drone4.jpg", "drone5.jpeg", "drone6.jpg", "drone7.jpeg"],
        link: "https://youtu.be/uAzl0aCdYd4?si=6V9QhTCO0bfYWfTH"
    },
    {
        id: "side-2",
        category: "side",
        title: "Autonomous Cleaning Robot",
        problem: "Repetitive floor cleaning tasks.",
        solution: "Obstacle-avoiding robot with vacuum mechanism.",
        tech: ["Embedded C", "Ultrasonic Sensors", "DC Motors", "Motor Drivers", "Autonomous Navigation"],
        folder: "cleaning_robot",
        images: ["cleanerv1 version1.jpg", "cleaning robot.jpeg", "cleaner2.jpeg", "cleaner3.jpeg", "cleaner4.jpeg"],
        link: "https://www.linkedin.com/posts/santhosh-k-a30502309_innovationinaction-swepathon-techforgood-activity-7229483711472242688-fJlR?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE6QH0QBmYWeY8DzQ9ysbAz0eR_QOoe0Xlw"
    },
    {
        id: "side-3",
        category: "side",
        title: "Robotic Arm (Prototype)",
        problem: "Learning inverse kinematics practically.",
        solution: "3D printed 4-DOF arm controlled via GUI.",
        tech: ["Arduino", "Python", "Inverse Kinematics", "Servo Motors", "Embedded Control"],
        folder: "robotic_arm",
        images: ["arm1.jpg", "arm2.jpg", "arm3.jpg"]
    },
    {
        id: "side-4",
        category: "side",
        title: "RC Airplane Model",
        problem: "Understanding aerodynamics and flight control.",
        solution: "Built a scratch-built RC plane with stabilized flight controller.",
        tech: ["Aerodynamics", "RC Control", "Balsa"],
        folder: "airplane_model",
        images: ["plane1.jpg", "plane2.jpg", "plane3.jpg", "plane4.jpg"]
    },
    {
        id: "side-5",
        category: "side",
        title: "Line Follower Robot",
        problem: "High-speed path tracking.",
        solution: "PID controlled robot for competitive racing.",
        tech: ["PID", "Arduino", "IR Array"],
        folder: "line_follower",
        images: ["build1.jpg"]
    },
    {
        id: "side-6",
        category: "side",
        title: "Robo Soccer Bot",
        problem: "Mobile robot coordination.",
        solution: "Fast omni-directional robot for soccer competitions.",
        tech: ["Bluetooth Communication", "C++", "Motor Control", "Mobile Robotics"],
        folder: "robo_soccer",
        images: ["soccer1.jpg", "soccer2.jpg", "soccer3.jpg"],
        link: "https://www.linkedin.com/posts/santhosh-k-a30502309_robosoccer-botbattle-mechatronics-activity-7329471597927428096-XI6p?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE6QH0QBmYWeY8DzQ9ysbAz0eR_QOoe0Xlw"
    },
    {
        id: "side-7",
        category: "side",
        title: "Penetration Testing Device",
        problem: "Network security auditing on the go.",
        solution: "Portable handheld device for WiFi analysis.",
        tech: ["ESP8266", "Deauth", "Network Security"],
        folder: "hacking_device",
        images: ["hacking_device_1.png"],
        link: "https://www.linkedin.com/posts/santhosh-k-a30502309_securityresearch-esp8266-wirelesshacking-activity-7294064206398521344-2A1x?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE6QH0QBmYWeY8DzQ9ysbAz0eR_QOoe0Xlw"
    },
    {
        id: "side-8",
        category: "side",
        title: "Web & App Development",
        problem: "Building responsive and functional digital experiences.",
        solution: "Developed portfolio sites and utility apps using modern frameworks.",
        tech: ["HTML/CSS", "JavaScript", "Flutter"],
        folder: "web_app_dev",
        images: [
            "WhatsApp Image 2025-10-24 at 10.45.39 PM (1).jpeg",
            "WhatsApp Image 2026-02-04 at 9.45.57 AM.jpeg"
        ],
        link: "https://www.linkedin.com/posts/santhosh-k-a30502309_webdevelopment-frontenddevelopment-portfolioproject-activity-7411451149372841985-v703?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE6QH0QBmYWeY8DzQ9ysbAz0eR_QOoe0Xlw"
    },


    // --- DIY ROBOTICS (robotic petand diy) ---
    // All 24 images aggregated here.
    // The renderer will explode these into individual gallery items.
    {
        id: "diy-collection",
        category: "diy",
        title: "DIY Robotics Collection", // Generic title, won't be shown per card if we explode
        folder: "robotic_pet_diy",
        images: [
            "1753796367366.jpg",
            "IMG20240227020501.jpg",
            "Screenshot 2026-02-04 100322.png",
            "Screenshot 2026-02-04 102342.png",
            "Screenshot 2026-02-04 102355.png",
            "Screenshot 2026-02-04 102406.png",
            "WhatsApp Image 2025-11-28 at 9.31.05 PM.jpeg",
            "WhatsApp Image 2025-11-28 at 9.42.10 PM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.42.00 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.42.03 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.42.32 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.43.18 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.43.43 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.46.47 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.47.33 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.47.34 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.47.35 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.47.41 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.51.17 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.53.34 AM.jpeg",
            "WhatsApp Image 2026-02-04 at 9.54.57 AM.jpeg",
            "aitracking.JPG",
            "nfcdooelock.jpg",
            "robo.jpg",
            "smart robot.jpg"
        ]
    },


    // --- EVENTS & CERTIFICATIONS ---
    // All 11 images
    {
        id: "event-collection",
        category: "event",
        title: "Events & Certifications",
        folder: "events_certificates",
        images: [
            "certificate1.jpg", "certificate2.jpg", "certificate3.jpg",
            "certificate4.jpeg", "certificate5.jpeg", "certificate6.jpeg", "certificate7.jpeg",
            "event1.jpg", "event2.jpg", "event4.jpg", "event5.jpeg"
        ]
    }
];
