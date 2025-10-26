document.addEventListener('DOMContentLoaded', () => {
    const themeCheckbox = document.getElementById('theme-checkbox');
    const body = document.body;

    // An array of page classes that have the matrix background and need theme change events
    const courseContentPages = [
        'applets-page', 'bpc-page', 'data-conversion-page', 'delegation-event-model-page',
        'exception-handling-page', 'functions-page', 'gui-awt-page', 'gui-swing-page',
        'inheritance-page', 'input-output-page', 'interfaces-page', 'jdbc-page',
        'multi-dimension-arrays-page', 'multithreading-page', 'object-oriented-programming-page',
        'packages-page', 'single-dimension-arrays-page', 'strings-page'
    ];

    // --- Theme Toggler ---
    themeCheckbox.addEventListener('change', () => {
        body.classList.toggle('light-mode');
        
        // Dispatch a theme change event for pages that need to react to it
        if (body.classList.contains('course-page') || courseContentPages.some(pageClass => body.classList.contains(pageClass))) {
            const event = new CustomEvent('themechange');
            document.dispatchEvent(event);
        }
    });

    // --- Page-Specific Backgrounds ---
    if (body.classList.contains('introduction-page')) {
        // Create floating alphabet background
        const alphabetBackground = document.querySelector('.alphabet-background');
        const letters = ['J', 'A', 'V', 'A'];
        const createLetter = () => {
            if (!alphabetBackground) return;
            const letter = document.createElement('span');
            letter.innerText = letters[Math.floor(Math.random() * letters.length)];
            
            const size = Math.random() * 3 + 2; // size between 2rem and 5rem
            letter.style.fontSize = `${size}rem`;
            letter.style.left = `${Math.random() * 100}vw`;
            letter.style.animationDuration = `${Math.random() * 15 + 10}s`; // 10-25 seconds
            letter.style.animationDelay = `${Math.random() * -10}s`; // Start at different times

            alphabetBackground.appendChild(letter);

            // Remove letter after animation to prevent clutter
            setTimeout(() => {
                letter.remove();
            }, 25000);
        };

        // Generate letters periodically
        setInterval(createLetter, 1500); // Changed from 500ms to 1.5s

        // --- Animate timeline on scroll ---
        const timelineItems = document.querySelectorAll('.timeline-item');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.5 // Trigger when 50% of the item is visible
        });

        timelineItems.forEach(item => observer.observe(item));

    } else if (courseContentPages.some(pageClass => body.classList.contains(pageClass))) {
        const defaultPaletteDark = [
            'rgba(212, 212, 212, 0.25)',
            'rgba(86, 156, 214, 0.25)',
            'rgba(78, 201, 176, 0.25)',
            'rgba(156, 220, 254, 0.25)'
        ];

        const defaultPaletteLight = [
            'rgba(51, 51, 51, 0.2)',
            'rgba(0, 0, 255, 0.18)',
            'rgba(38, 127, 153, 0.18)'
        ];

        // --- Applet Questions Data ---
        // Only populate data if we are on the applets page
        if (body.classList.contains('applets-page')) {
            const appletData = [
                {
                    question: "Create an applet showing \"Hello World\" embedded in an HTML page.",
                    code: `<span class="comment">// HelloWorldApplet.java</span>
<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.Graphics;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HelloWorldApplet</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.drawString(<span class="string">"Hello World"</span>, 25, 50);
    }
}

<span class="comment">// index.html (to embed the applet)</span>
&lt;html&gt;
    &lt;body&gt;
        &lt;applet code=<span class="string">"HelloWorldApplet.class"</span> width=<span class="string">"300"</span> height=<span class="string">"100"</span>&gt;
        &lt;/applet&gt;
    &lt;/body&gt;
&lt;/html&gt;`,
                    output: "An applet window appears on the HTML page, displaying the text 'Hello World'."
                },
                {
                    question: "Create a \"Hello World\" applet for appletviewer.",
                    code: `<span class="comment">// HelloWorldAppletViewer.java</span>
<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.Graphics;

<span class="comment">/*
&lt;applet code="HelloWorldAppletViewer.class" width="300" height="100"&gt;
&lt;/applet&gt;
*/</span>
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HelloWorldAppletViewer</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.drawString(<span class="string">"Hello World"</span>, 25, 50);
    }
}`,
                    output: "When you run `appletviewer HelloWorldAppletViewer.java`, a standalone window appears displaying 'Hello World'."
                },
                {
                    question: "Create an applet to draw a circle.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawCircle</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.setColor(<span class="type">Color</span>.blue);
        g.drawOval(50, 50, 100, 100); <span class="comment">// x, y, width, height</span>
    }
}`,
                    output: "A blue circle with a diameter of 100 pixels is drawn on the applet."
                },
                {
                    question: "Create an applet to draw a polygon.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawPolygon</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        <span class="keyword">int</span>[] xPoints = {40, 150, 180, 100, 20};
        <span class="keyword">int</span>[] yPoints = {20, 40, 90, 120, 80};
        <span class="keyword">int</span> nPoints = 5;
        g.setColor(<span class="type">Color</span>.red);
        g.drawPolygon(xPoints, yPoints, nPoints);
    }
}`,
                    output: "A red pentagon is drawn on the applet, connecting the specified x and y coordinates."
                },
                {
                    question: "Create an applet to draw a rectangle.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawRectangle</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.setColor(<span class="type">Color</span>.green);
        g.drawRect(50, 50, 150, 80); <span class="comment">// x, y, width, height</span>
    }
}`,
                    output: "A green rectangle is drawn on the applet, 150 pixels wide and 80 pixels tall."
                },
                {
                    question: "Create an applet to draw a square.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawSquare</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.setColor(<span class="type">Color</span>.magenta);
        g.drawRect(50, 50, 100, 100); <span class="comment">// Equal width and height</span>
    }
}`,
                    output: "A magenta square is drawn on the applet with sides of 100 pixels."
                },
                {
                    question: "Create an applet to draw 4 concentric circles.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ConcentricCircles</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        <span class="keyword">int</span> centerX = 150;
        <span class="keyword">int</span> centerY = 150;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 4; i++) {
            <span class="keyword">int</span> radius = 20 * (i + 1);
            g.drawOval(centerX - radius, centerY - radius, 2 * radius, 2 * radius);
        }
    }
}`,
                    output: "Four circles are drawn, all centered at the same point, with increasing radii."
                },
                {
                    question: "Create an applet to draw a line.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawLine</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.drawLine(20, 20, 180, 120); <span class="comment">// x1, y1, x2, y2</span>
    }
}`,
                    output: "A black line is drawn diagonally from near the top-left to near the bottom-right of the applet."
                },
                {
                    question: "Create an applet to draw an oval.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawOval</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.setColor(<span class="type">Color</span>.orange);
        g.drawOval(50, 50, 150, 80); <span class="comment">// x, y, width, height</span>
    }
}`,
                    output: "An orange oval is drawn on the applet, 150 pixels wide and 80 pixels tall."
                },
                {
                    question: "Create an applet to draw an arc.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawArc</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.drawArc(50, 50, 100, 100, 0, 90); <span class="comment">// x, y, width, height, startAngle, arcAngle</span>
    }
}`,
                    output: "A 90-degree arc (a quarter of a circle) is drawn on the applet."
                },
                {
                    question: "Create an applet to change the background color.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ChangeBgColor</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> init() {
        setBackground(<span class="type">Color</span>.cyan);
    }
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.drawString(<span class="string">"Background color changed!"</span>, 20, 20);
    }
}`,
                    output: "The applet window's background is set to cyan."
                },
                {
                    question: "Create an applet to draw a rounded rectangle.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DrawRoundRect</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.drawRoundRect(50, 50, 150, 80, 20, 20); <span class="comment">// x, y, width, height, arcWidth, arcHeight</span>
    }
}`,
                    output: "A rectangle with rounded corners is drawn on the applet."
                },
                {
                    question: "Create an applet to set font.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SetFontApplet</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        <span class="type">Font</span> newFont = <span class="keyword">new</span> <span class="type">Font</span>(<span class="string">"Serif"</span>, <span class="type">Font</span>.BOLD, 24);
        g.setFont(newFont);
        g.drawString(<span class="string">"This is a new font!"</span>, 20, 50);
    }
}`,
                    output: "The text 'This is a new font!' is displayed in a bold, 24-point Serif font."
                },
                {
                    question: "Create an applet to display a digital clock.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.util.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DigitalClock</span> <span class="keyword">extends</span> <span class="type">Applet</span> <span class="keyword">implements</span> <span class="type">Runnable</span> {
    <span class="type">Thread</span> t = <span class="keyword">null</span>;
    <span class="keyword">int</span> hours=0, minutes=0, seconds=0;
    <span class="type">String</span> timeString = <span class="string">""</span>;

    <span class="keyword">public</span> <span class="keyword">void</span> start() {
        t = <span class="keyword">new</span> <span class="type">Thread</span>(<span class="keyword">this</span>);
        t.start();
    }

    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="keyword">try</span> {
            <span class="keyword">while</span> (<span class="keyword">true</span>) {
                <span class="type">Calendar</span> cal = <span class="type">Calendar</span>.getInstance();
                hours = cal.get(<span class="type">Calendar</span>.HOUR_OF_DAY);
                minutes = cal.get(<span class="type">Calendar</span>.MINUTE);
                seconds = cal.get(<span class="type">Calendar</span>.SECOND);
                <span class="type">Thread</span>.sleep(1000);
                repaint();
            }
        } <span class="keyword">catch</span> (<span class="type">Exception</span> e) {}
    }

    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.setColor(<span class="type">Color</span>.blue);
        g.drawString(hours + <span class="string">":"</span> + minutes + <span class="string">":"</span> + seconds, 50, 50);
    }
}`,
                    output: "The applet displays the current time, updating every second."
                }
                ,
                {
                    question: "Draw a Smiling Face using Graphics Class Methods.",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SmileyFace</span> <span class="keyword">extends</span> <span class="type">Applet</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        g.setColor(<span class="type">Color</span>.yellow);
        g.fillOval(50, 50, 150, 150); <span class="comment">// Face</span>
        g.setColor(<span class="type">Color</span>.black);
        g.fillOval(85, 90, 15, 25); <span class="comment">// Left Eye</span>
        g.fillOval(150, 90, 15, 25); <span class="comment">// Right Eye</span>
        g.drawArc(90, 130, 70, 40, 180, 180); <span class="comment">// Smile</span>
    }
}`,
                    output: "A yellow circle with two black oval eyes and a simple arc for a smile is drawn on the applet."
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            // Populate question list
            appletData.forEach((item, index) => {
                const questionDiv = document.createElement('div');
                questionDiv.className = 'question-item';
                questionDiv.dataset.index = index;

                const numberSpan = document.createElement('span');
                numberSpan.className = 'question-number';
                numberSpan.textContent = `${index + 1}.`;

                const textSpan = document.createElement('span');
                textSpan.className = 'question-text';
                textSpan.textContent = item.question;

                questionDiv.appendChild(numberSpan);
                questionDiv.appendChild(textSpan);
                questionList.appendChild(questionDiv);
            });

            // Handle question clicks
            questionList.addEventListener('click', (e) => {
                const questionItem = e.target.closest('.question-item');
                if (questionItem) {
                    // Remove active class from all items
                    questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                    
                    // Add active class to clicked item
                    questionItem.classList.add('active');

                    const index = questionItem.dataset.index;
                    const data = appletData[index];

                    codeContent.innerHTML = data.code;
                    outputContent.innerHTML = `<p>${data.output}</p>`;
                }
            });
        } else if (body.classList.contains('bpc-page')) {
            const bpcData = [
                {
                    question: "Write a Java program to print ‘Hello World!’ on screen.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HelloWorld</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Hello World!"</span>);
    }
}`,
                    output: "Hello World!"
                },
                {
                    question: "Write a Java program to print the sum of two numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumOfTwo</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> num1 = 74;
        <span class="keyword">int</span> num2 = 36;
        <span class="keyword">int</span> sum = num1 + num2;
        <span class="type">System</span>.out.println(<span class="string">"The sum is: "</span> + sum);
    }
}`,
                    output: "The sum is: 110"
                },
                {
                    question: "Write a Java program that takes two numbers and display the product of two numbers.",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ProductOfTwo</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> input = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input first number: "</span>);
        <span class="keyword">int</span> num1 = input.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input second number: "</span>);
        <span class="keyword">int</span> num2 = input.nextInt();
        <span class="type">System</span>.out.println(num1 + <span class="string">" x "</span> + num2 + <span class="string">" = "</span> + (num1 * num2));
    }
}`,
                    output: "Input first number: 25\nInput second number: 5\n25 x 5 = 125"
                },
                {
                    question: "Write a Java program to print the sum, multiply, subtract, divide and remainder of two numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AllOperations</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a = 125;
        <span class="keyword">int</span> b = 24;
        <span class="type">System</span>.out.println(a + <span class="string">" + "</span> + b + <span class="string">" = "</span> + (a + b));
        <span class="type">System</span>.out.println(a + <span class="string">" - "</span> + b + <span class="string">" = "</span> + (a - b));
        <span class="type">System</span>.out.println(a + <span class="string">" x "</span> + b + <span class="string">" = "</span> + (a * b));
        <span class="type">System</span>.out.println(a + <span class="string">" / "</span> + b + <span class="string">" = "</span> + (a / b));
        <span class="type">System</span>.out.println(a + <span class="string">" mod "</span> + b + <span class="string">" = "</span> + (a % b));
    }
}`,
                    output: "125 + 24 = 149\n125 - 24 = 101\n125 x 24 = 3000\n125 / 24 = 5\n125 mod 24 = 5"
                },
                {
                    question: "Write a Java program that takes five numbers as input to calculate and print the average of the numbers.",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AverageOfFive</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="keyword">double</span> sum = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 5; i++) {
            <span class="type">System</span>.out.print(<span class="string">"Input number "</span> + i + <span class="string">": "</span>);
            sum += in.nextDouble();
        }
        <span class="type">System</span>.out.println(<span class="string">"Average of five numbers is: "</span> + (sum / 5));
    }
}`,
                    output: "Input number 1: 10\nInput number 2: 20\nInput number 3: 30\nInput number 4: 40\nInput number 5: 50\nAverage of five numbers is: 30.0"
                },
                {
                    question: "Write a Java program to swap two variables.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SwapVariables</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a = 10, b = 20, temp;
        <span class="type">System</span>.out.println(<span class="string">"Before swap: a = "</span> + a + <span class="string">", b = "</span> + b);
        temp = a;
        a = b;
        b = temp;
        <span class="type">System</span>.out.println(<span class="string">"After swap: a = "</span> + a + <span class="string">", b = "</span> + b);
    }
}`,
                    output: "Before swap: a = 10, b = 20\nAfter swap: a = 20, b = 10"
                },
                {
                    question: "Write a Java program to convert a decimal number to binary numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DecimalToBinary</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> decimalNumber = 5;
        <span class="type">String</span> binaryString = <span class="type">Integer</span>.toBinaryString(decimalNumber);
        <span class="type">System</span>.out.println(<span class="string">"Binary representation of "</span> + decimalNumber + <span class="string">" is "</span> + binaryString);
    }
}`,
                    output: "Binary representation of 5 is 101"
                },
                {
                    question: "Write a Java program to convert a binary number to decimal number.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BinaryToDecimal</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> binaryString = <span class="string">"10101"</span>;
        <span class="keyword">int</span> decimalNumber = <span class="type">Integer</span>.parseInt(binaryString, 2);
        <span class="type">System</span>.out.println(<span class="string">"Decimal representation of "</span> + binaryString + <span class="string">" is "</span> + decimalNumber);
    }
}`,
                    output: "Decimal representation of 10101 is 21"
                },
                {
                    question: "Write a Java program to check whether Java is installed on your computer or not.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CheckJavaVersion</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"\nJava Version: "</span>+<span class="type">System</span>.getProperty(<span class="string">"java.version"</span>));
        <span class="type">System</span>.out.println(<span class="string">"Java Runtime Version: "</span>+<span class="type">System</span>.getProperty(<span class="string">"java.runtime.version"</span>));
    }
}`,
                    output: "Java Version: 17.0.1\nJava Runtime Version: 17.0.1+12-LTS-39"
                },
                {
                    question: "Write a Java program and compute the sum of the digits of an integer.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumOfDigits</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> number = 253;
        <span class="keyword">int</span> sum = 0;
        <span class="keyword">while</span> (number != 0) {
            sum += number % 10;
            number /= 10;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum of digits is: "</span> + sum);
    }
}`,
                    output: "Sum of digits is: 10"
                },
                {
                    question: "Write a Java program to compare two numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CompareNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> num1 = 25;
        <span class="keyword">int</span> num2 = 39;
        <span class="keyword">if</span> (num1 != num2) <span class="type">System</span>.out.println(num1 + <span class="string">" != "</span> + num2);
        <span class="keyword">if</span> (num1 < num2) <span class="type">System</span>.out.println(num1 + <span class="string">" < "</span> + num2);
        <span class="keyword">if</span> (num1 <= num2) <span class="type">System</span>.out.println(num1 + <span class="string">" <= "</span> + num2);
    }
}`,
                    output: "25 != 39\n25 < 39\n25 <= 39"
                },
                {
                    question: "Write a Java program to count the letters, spaces, numbers and other characters of an input string.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountChars</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> test = <span class="string">"Aa kiu, I swd skieo 236587. GH kiu: sieo?? 25.33"</span>;
        <span class="keyword">char</span>[] ch = test.toCharArray();
        <span class="keyword">int</span> letter = 0, space = 0, num = 0, other = 0;
        <span class="keyword">for</span>(<span class="keyword">int</span> i = 0; i < test.length(); i++){
            <span class="keyword">if</span>(<span class="type">Character</span>.isLetter(ch[i])) letter++;
            <span class="keyword">else if</span>(<span class="type">Character</span>.isDigit(ch[i])) num++;
            <span class="keyword">else if</span>(<span class="type">Character</span>.isSpaceChar(ch[i])) space++;
            <span class="keyword">else</span> other++;
        }
        <span class="type">System</span>.out.println(<span class="string">"letter: "</span> + letter);
        <span class="type">System</span>.out.println(<span class="string">"space: "</span> + space);
        <span class="type">System</span>.out.println(<span class="string">"number: "</span> + num);
        <span class="type">System</span>.out.println(<span class="string">"other: "</span> + other);
    }
}`,
                    output: "letter: 23\nspace: 9\nnumber: 8\nother: 4"
                },
                {
                    question: "Write a Java program to print the ascii value of a given character.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AsciiValue</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">char</span> ch = <span class="string">'A'</span>;
        <span class="keyword">int</span> ascii = ch;
        <span class="type">System</span>.out.println(<span class="string">"The ASCII value of "</span> + ch + <span class="string">" is: "</span> + ascii);
    }
}`,
                    output: "The ASCII value of A is: 65"
                },
                {
                    question: "Write a Java program that accepts an integer (n) and computes the value of n+nn+nnn.",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ComputeN</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input number: "</span>);
        <span class="keyword">int</span> n = in.nextInt();
        <span class="type">System</span>.out.printf(<span class="string">"%d + %d%d + %d%d%d\n"</span>, n, n, n, n, n, n);
    }
}`,
                    output: "Input number: 5\n5 + 55 + 555"
                },
                {
                    question: "Write a Java program to display the system time.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SystemTime</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args){
        <span class="type">System</span>.out.format(<span class="string">"\nCurrent Date time: %tc%n\n"</span>, <span class="type">System</span>.currentTimeMillis());
   }
}`,
                    output: "Current Date time: Mon May 20 12:30:00 GMT 2024"
                },
                {
                    question: "Write a Java program to print the odd numbers from 1 to 20.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">OddNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Odd numbers from 1 to 20:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 20; i++) {
            <span class="keyword">if</span> (i % 2 != 0) {
                <span class="type">System</span>.out.println(i);
            }
        }
    }
}`,
                    output: "Odd numbers from 1 to 20:\n1\n3\n5\n7\n9\n11\n13\n15\n17\n19"
                },
                {
                    question: "Write a Java program to print the even numbers from 1 to 20.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">EvenNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Even numbers from 1 to 20:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 20; i++) {
            <span class="keyword">if</span> (i % 2 == 0) {
                <span class="type">System</span>.out.println(i);
            }
        }
    }
}`,
                    output: "Even numbers from 1 to 20:\n2\n4\n6\n8\n10\n12\n14\n16\n18\n20"
                },
                {
                    question: "Write a Java program to convert a string to an integer.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToInt</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"123"</span>;
        <span class="keyword">try</span> {
            <span class="keyword">int</span> number = <span class="type">Integer</span>.parseInt(str);
            <span class="type">System</span>.out.println(<span class="string">"The integer value is: "</span> + number);
        } <span class="keyword">catch</span> (<span class="type">NumberFormatException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Invalid number format."</span>);
        }
    }
}`,
                    output: "The integer value is: 123"
                },
                {
                    question: "Write a Java program to convert seconds to hour, minute and seconds.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SecondsConverter</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> totalSeconds = 86399;
        <span class="keyword">int</span> hours = totalSeconds / 3600;
        <span class="keyword">int</span> minutes = (totalSeconds % 3600) / 60;
        <span class="keyword">int</span> seconds = totalSeconds % 60;
        <span class="type">System</span>.out.println(hours + <span class="string">":"</span> + minutes + <span class="string">":"</span> + seconds);
    }
}`,
                    output: "23:59:59"
                },
                {
                    question: "Write a Java program to compute the sum of the first 100 prime numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumOfPrimes</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> count = 0, num = 2, sum = 0;
        <span class="keyword">while</span> (count < 100) {
            <span class="keyword">boolean</span> isPrime = <span class="keyword">true</span>;
            <span class="keyword">for</span> (<span class="keyword">int</span> i = 2; i <= <span class="type">Math</span>.sqrt(num); i++) {
                <span class="keyword">if</span> (num % i == 0) {
                    isPrime = <span class="keyword">false</span>;
                    <span class="keyword">break</span>;
                }
            }
            <span class="keyword">if</span> (isPrime) {
                sum += num;
                count++;
            }
            num++;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum of the first 100 prime numbers: "</span> + sum);
    }
}`,
                    output: "Sum of the first 100 prime numbers: 24133"
                },
                {
                    question: "Write a Java program to swap the first and last elements of an array and create a new array.",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SwapArrayElements</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] originalArray = {20, 30, 40, 50, 60};
        <span class="keyword">int</span>[] newArray = Arrays.copyOf(originalArray, originalArray.length);
        <span class="keyword">int</span> temp = newArray[0];
        newArray[0] = newArray[newArray.length - 1];
        newArray[newArray.length - 1] = temp;
        <span class="type">System</span>.out.println(<span class="string">"New array after swap: "</span> + <span class="type">Arrays</span>.toString(newArray));
    }
}`,
                    output: "New array after swap: [60, 30, 40, 50, 20]"
                },
                {
                    question: "Write a Java program to count the number of even and odd elements in a given array.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountEvenOdd</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {5, 7, 2, 4, 9};
        <span class="keyword">int</span> evenCount = 0, oddCount = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> num : array) {
            <span class="keyword">if</span> (num % 2 == 0) evenCount++;
            <span class="keyword">else</span> oddCount++;
        }
        <span class="type">System</span>.out.println(<span class="string">"Even elements: "</span> + evenCount);
        <span class="type">System</span>.out.println(<span class="string">"Odd elements: "</span> + oddCount);
    }
}`,
                    output: "Even elements: 2\nOdd elements: 3"
                },
                {
                    question: "Write a Java program to compute the square root of an given integer.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SquareRoot</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> number = 25;
        <span class="keyword">double</span> sqrt = <span class="type">Math</span>.sqrt(number);
        <span class="type">System</span>.out.println(<span class="string">"Square root of "</span> + number + <span class="string">" is: "</span> + sqrt);
    }
}`,
                    output: "Square root of 25 is: 5.0"
                },
                {
                    question: "Write a Java program to check if a positive number is a palindrome or not.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PalindromeCheck</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> num = 121, reversedNum = 0, remainder, originalNum;
        originalNum = num;
        <span class="keyword">while</span> (num != 0) {
            remainder = num % 10;
            reversedNum = reversedNum * 10 + remainder;
            num /= 10;
        }
        <span class="keyword">if</span> (originalNum == reversedNum) <span class="type">System</span>.out.println(originalNum + <span class="string">" is a palindrome."</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(originalNum + <span class="string">" is not a palindrome."</span>);
    }
}`,
                    output: "121 is a palindrome."
                },
                {
                    question: "Write a Java program to add two numbers without using any arithmetic operators.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AddWithoutOperator</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a = 10, b = 20;
        <span class="keyword">while</span> (b != 0) {
            <span class="keyword">int</span> carry = a & b;
            a = a ^ b;
            b = carry << 1;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum is: "</span> + a);
    }
}`,
                    output: "Sum is: 30"
                },
                {
                    question: "Write a Java program to add all the digits of a given positive integer.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumAllDigits</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> num = 12345;
        <span class="keyword">int</span> sum = 0;
        <span class="keyword">while</span> (num > 0) {
            sum += num % 10;
            num /= 10;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum of all digits: "</span> + sum);
    }
}`,
                    output: "Sum of all digits: 15"
                },
                {
                    question: "Java program to find area of circle.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AreaOfCircle</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> radius = 7.5;
        <span class="keyword">double</span> area = <span class="type">Math</span>.PI * radius * radius;
        <span class="type">System</span>.out.println(<span class="string">"Area is = "</span> + area);
    }
}`,
                    output: "Area is = 176.71458676442586"
                },
                {
                    question: "Java Program to find area of rectangle.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AreaOfRectangle</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> width = 5.6;
        <span class="keyword">double</span> height = 8.5;
        <span class="keyword">double</span> area = width * height;
        <span class="type">System</span>.out.println(<span class="string">"Area is "</span> + width + <span class="string">" * "</span> + height + <span class="string">" = "</span> + area);
    }
}`,
                    output: "Area is 5.6 * 8.5 = 47.6"
                },
                {
                    question: "Java Program to find area of triangle.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AreaOfTriangle</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> base = 10;
        <span class="keyword">double</span> height = 15;
        <span class="keyword">double</span> area = (base * height) / 2;
        <span class="type">System</span>.out.println(<span class="string">"Area of triangle is: "</span> + area);
    }
}`,
                    output: "Area of triangle is: 75.0"
                },
                {
                    question: "Java Program to find area of equilateral triangle.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AreaOfEquilateralTriangle</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> side = 10;
        <span class="keyword">double</span> area = (<span class="type">Math</span>.sqrt(3) / 4) * (side * side);
        <span class="type">System</span>.out.println(<span class="string">"Area of equilateral triangle is: "</span> + area);
    }
}`,
                    output: "Area of equilateral triangle is: 43.30127018922193"
                },
                {
                    question: "Java Program to find area of rhombus.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AreaOfRhombus</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> d1 = 10;
        <span class="keyword">double</span> d2 = 20;
        <span class="keyword">double</span> area = (d1 * d2) / 2;
        <span class="type">System</span>.out.println(<span class="string">"Area of rhombus is: "</span> + area);
    }
}`,
                    output: "Area of rhombus is: 100.0"
                },
                {
                    question: "Java Program to find area of parallelogram.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AreaOfParallelogram</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> base = 10;
        <span class="keyword">double</span> height = 20;
        <span class="keyword">double</span> area = base * height;
        <span class="type">System</span>.out.println(<span class="string">"Area of parallelogram is: "</span> + area);
    }
}`,
                    output: "Area of parallelogram is: 200.0"
                },
                {
                    question: "Java Program to find area of Prism.",
                    code: `<span class="comment">// Assuming a rectangular prism (cuboid) for surface area</span>
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SurfaceAreaOfPrism</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> length = 5, width = 10, height = 15;
        <span class="keyword">double</span> area = 2 * (length * width + width * height + height * length);
        <span class="type">System</span>.out.println(<span class="string">"Surface Area of Prism is: "</span> + area);
    }
}`,
                    output: "Surface Area of Prism is: 550.0"
                },
                {
                    question: "Java Program to find volume of sphere.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VolumeOfSphere</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> radius = 5;
        <span class="keyword">double</span> volume = (4.0/3.0) * <span class="type">Math</span>.PI * <span class="type">Math</span>.pow(radius, 3);
        <span class="type">System</span>.out.println(<span class="string">"Volume of sphere is: "</span> + volume);
    }
}`,
                    output: "Volume of sphere is: 523.5987755982989"
                },
                {
                    question: "Java Program to find volume of cylinder.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VolumeOfCylinder</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> radius = 5, height = 10;
        <span class="keyword">double</span> volume = <span class="type">Math</span>.PI * radius * radius * height;
        <span class="type">System</span>.out.println(<span class="string">"Volume of cylinder is: "</span> + volume);
    }
}`,
                    output: "Volume of cylinder is: 785.3981633974483"
                },
                {
                    question: "Java Program to find volume of cuboid.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VolumeOfCuboid</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> length = 5, width = 10, height = 15;
        <span class="keyword">double</span> volume = length * width * height;
        <span class="type">System</span>.out.println(<span class="string">"Volume of cuboid is: "</span> + volume);
    }
}`,
                    output: "Volume of cuboid is: 750.0"
                },
                {
                    question: "Java Program to find volume of cone.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VolumeOfCone</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> radius = 5, height = 10;
        <span class="keyword">double</span> volume = (<span class="type">Math</span>.PI * radius * radius * height) / 3;
        <span class="type">System</span>.out.println(<span class="string">"Volume of cone is: "</span> + volume);
    }
}`,
                    output: "Volume of cone is: 261.79938779914943"
                },
                {
                    question: "Java program to find surface area of cuboid.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SurfaceAreaOfCuboid</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> length = 5, width = 10, height = 15;
        <span class="keyword">double</span> area = 2 * (length * width + width * height + height * length);
        <span class="type">System</span>.out.println(<span class="string">"Surface Area of Cuboid is: "</span> + area);
    }
}`,
                    output: "Surface Area of Cuboid is: 550.0"
                },
                {
                    question: "Java program to find surface area of cylinder.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SurfaceAreaOfCylinder</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> radius = 5, height = 10;
        <span class="keyword">double</span> area = 2 * <span class="type">Math</span>.PI * radius * (radius + height);
        <span class="type">System</span>.out.println(<span class="string">"Surface Area of Cylinder is: "</span> + area);
    }
}`,
                    output: "Surface Area of Cylinder is: 471.23889803846896"
                },
                {
                    question: "Java program to find surface area of cube.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SurfaceAreaOfCube</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> side = 10;
        <span class="keyword">double</span> area = 6 * side * side;
        <span class="type">System</span>.out.println(<span class="string">"Surface Area of Cube is: "</span> + area);
    }
}`,
                    output: "Surface Area of Cube is: 600.0"
                },
                {
                    question: "Java program to calculate average marks.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AverageMarks</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] marks = {85, 90, 78, 92, 88};
        <span class="keyword">double</span> sum = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> mark : marks) {
            sum += mark;
        }
        <span class="keyword">double</span> average = sum / marks.length;
        <span class="type">System</span>.out.println(<span class="string">"Average marks: "</span> + average);
    }
}`,
                    output: "Average marks: 86.6"
                },
                {
                    question: "Java program to check vowel or consonant.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VowelConsonant</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">char</span> ch = <span class="string">'a'</span>;
        <span class="keyword">if</span>(ch == <span class="string">'a'</span> || ch == <span class="string">'e'</span> || ch == <span class="string">'i'</span> || ch == <span class="string">'o'</span> || ch == <span class="string">'u'</span> )
            <span class="type">System</span>.out.println(ch + <span class="string">" is vowel"</span>);
        <span class="keyword">else</span>
            <span class="type">System</span>.out.println(ch + <span class="string">" is consonant"</span>);
    }
}`,
                    output: "a is vowel"
                },
                {
                    question: "Java program to sum of N numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumOfN</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> n = 10;
        <span class="keyword">int</span> sum = n * (n + 1) / 2;
        <span class="type">System</span>.out.println(<span class="string">"Sum of first "</span> + n + <span class="string">" numbers is: "</span> + sum);
    }
}`,
                    output: "Sum of first 10 numbers is: 55"
                },
                {
                    question: "Java program to find factorial of any number.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Factorial</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> number = 5;
        <span class="keyword">long</span> fact = 1;
        <span class="keyword">for</span>(<span class="keyword">int</span> i = 1; i <= number; i++) {
            fact = fact * i;
        }
        <span class="type">System</span>.out.println(<span class="string">"Factorial of "</span> + number + <span class="string">" is: "</span> + fact);
    }
}`,
                    output: "Factorial of 5 is: 120"
                },
                {
                    question: "Java Program to calculate electricity bill.",
                    code: `<span class="comment">// A simplified example</span>
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ElectricityBill</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> units = 250;
        <span class="keyword">double</span> bill = 0;
        <span class="keyword">if</span>(units <= 100) bill = units * 1.20;
        <span class="keyword">else if</span>(units <= 300) bill = 100 * 1.20 + (units - 100) * 2;
        <span class="keyword">else</span> bill = 100 * 1.20 + 200 * 2 + (units - 300) * 3;
        <span class="type">System</span>.out.println(<span class="string">"Bill for "</span> + units + <span class="string">" units is: Rs. "</span> + bill);
    }
}`,
                    output: "Bill for 250 units is: Rs. 420.0"
                },
                {
                    question: "Java Program To Calculate CGPA Percentage",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CgpaToPercentage</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> cgpa = 8.5;
        <span class="keyword">double</span> percentage = cgpa * 9.5;
        <span class="type">System</span>.out.println(<span class="string">"Percentage for CGPA "</span> + cgpa + <span class="string">" is: "</span> + percentage + <span class="string">"%"</span>);
    }
}`,
                    output: "Percentage for CGPA 8.5 is: 80.75%"
                },
                {
                    question: "Java Program to calculate compound interest",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CompoundInterest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> principal = 10000, rate = 5, time = 2;
        <span class="keyword">double</span> amount = principal * <span class="type">Math</span>.pow(1 + rate / 100, time);
        <span class="keyword">double</span> ci = amount - principal;
        <span class="type">System</span>.out.println(<span class="string">"Compound Interest is: "</span> + ci);
    }
}`,
                    output: "Compound Interest is: 1025.0"
                },
                {
                    question: "Java Program To Calculate Batting Average",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BattingAverage</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> totalRuns = 5000;
        <span class="keyword">int</span> timesOut = 90;
        <span class="keyword">double</span> average = (<span class="keyword">double</span>)totalRuns / timesOut;
        <span class="type">System</span>.out.println(<span class="string">"Batting Average: "</span> + average);
    }
}`,
                    output: "Batting Average: 55.55555555555556"
                },
                {
                    question: "Java Program to Calculate Commission Percentage",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Commission</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> saleAmount = 10000;
        <span class="keyword">double</span> commissionRate = 5; <span class="comment">// 5%</span>
        <span class="keyword">double</span> commission = (saleAmount * commissionRate) / 100;
        <span class="type">System</span>.out.println(<span class="string">"Commission amount is: "</span> + commission);
    }
}`,
                    output: "Commission amount is: 500.0"
                },
                {
                    question: "Java Program To Find Distance Between Two Points",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DistanceBetweenPoints</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> x1 = 2, y1 = 3;
        <span class="keyword">int</span> x2 = 5, y2 = 7;
        <span class="keyword">double</span> distance = <span class="type">Math</span>.sqrt(<span class="type">Math</span>.pow(x2 - x1, 2) + <span class="type">Math</span>.pow(y2 - y1, 2));
        <span class="type">System</span>.out.println(<span class="string">"Distance between the points is: "</span> + distance);
    }
}`,
                    output: "Distance between the points is: 5.0"
                },
                {
                    question: "Java Program To Calculate Power Of Number",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PowerOfNumber</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> base = 3;
        <span class="keyword">double</span> exponent = 4;
        <span class="keyword">double</span> result = <span class="type">Math</span>.pow(base, exponent);
        <span class="type">System</span>.out.println(base + <span class="string">" to the power of "</span> + exponent + <span class="string">" is: "</span> + result);
    }
}`,
                    output: "3.0 to the power of 4.0 is: 81.0"
                },
                {
                    question: "Write a Java program to take three numbers from the user and print the greatest number",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">GreatestOfThree</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input the 1st number: "</span>);
        <span class="keyword">int</span> num1 = in.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input the 2nd number: "</span>);
        <span class="keyword">int</span> num2 = in.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input the 3rd number: "</span>);
        <span class="keyword">int</span> num3 = in.nextInt();
        <span class="keyword">int</span> greatest = num1;
        <span class="keyword">if</span> (num2 > greatest) greatest = num2;
        <span class="keyword">if</span> (num3 > greatest) greatest = num3;
        <span class="type">System</span>.out.println(<span class="string">"The greatest: "</span> + greatest);
    }
}`,
                    output: "Input the 1st number: 25\nInput the 2nd number: 78\nInput the 3rd number: 87\nThe greatest: 87"
                },
                {
                    question: "Write a Java program to find the number of days in a month",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DaysInMonth</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input a month number: "</span>);
        <span class="keyword">int</span> month = in.nextInt();
        <span class="keyword">int</span> days = 0;
        <span class="keyword">switch</span> (month) {
            <span class="keyword">case</span> 1: <span class="keyword">case</span> 3: <span class="keyword">case</span> 5: <span class="keyword">case</span> 7: <span class="keyword">case</span> 8: <span class="keyword">case</span> 10: <span class="keyword">case</span> 12: days = 31; <span class="keyword">break</span>;
            <span class="keyword">case</span> 4: <span class="keyword">case</span> 6: <span class="keyword">case</span> 9: <span class="keyword">case</span> 11: days = 30; <span class="keyword">break</span>;
            <span class="keyword">case</span> 2: days = 28; <span class="comment">// Assuming non-leap year</span>
                <span class="type">System</span>.out.println(<span class="string">"28 or 29 days"</span>); <span class="keyword">break</span>;
            <span class="keyword">default</span>: <span class="type">System</span>.out.println(<span class="string">"Invalid month."</span>);
        }
        <span class="keyword">if</span> (days != 0) <span class="type">System</span>.out.println(<span class="string">"Number of days: "</span> + days);
    }
}`,
                    output: "Input a month number: 2\n28 or 29 days"
                },
                {
                    question: "Write a Java program to test a number is positive or negative",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PositiveNegative</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> number = 35;
        <span class="keyword">if</span> (number > 0) <span class="type">System</span>.out.println(<span class="string">"Number is positive"</span>);
        <span class="keyword">else if</span> (number < 0) <span class="type">System</span>.out.println(<span class="string">"Number is negative"</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(<span class="string">"Number is zero"</span>);
    }
}`,
                    output: "Number is positive"
                },
                {
                    question: "Write a Java Program to accept number of week’s day (1-7) and print name of the day",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DayOfWeek</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input number: "</span>);
        <span class="keyword">int</span> day = in.nextInt();
        <span class="keyword">switch</span> (day) {
            <span class="keyword">case</span> 1: <span class="type">System</span>.out.println(<span class="string">"Monday"</span>); <span class="keyword">break</span>;
            <span class="keyword">case</span> 2: <span class="type">System</span>.out.println(<span class="string">"Tuesday"</span>); <span class="keyword">break</span>;
            <span class="keyword">case</span> 3: <span class="type">System</span>.out.println(<span class="string">"Wednesday"</span>); <span class="keyword">break</span>;
            <span class="keyword">case</span> 4: <span class="type">System</span>.out.println(<span class="string">"Thursday"</span>); <span class="keyword">break</span>;
            <span class="keyword">case</span> 5: <span class="type">System</span>.out.println(<span class="string">"Friday"</span>); <span class="keyword">break</span>;
            <span class="keyword">case</span> 6: <span class="type">System</span>.out.println(<span class="string">"Saturday"</span>); <span class="keyword">break</span>;
            <span class="keyword">case</span> 7: <span class="type">System</span>.out.println(<span class="string">"Sunday"</span>); <span class="keyword">break</span>;
            <span class="keyword">default</span>: <span class="type">System</span>.out.println(<span class="string">"Invalid day range"</span>);
        }
    }
}`,
                    output: "Input number: 3\nWednesday"
                },
                {
                    question: "Write a Java program that takes a year from user and print whether that year is a leap year or not",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LeapYear</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input a year: "</span>);
        <span class="keyword">int</span> year = in.nextInt();
        <span class="keyword">boolean</span> isLeap = ((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0);
        <span class="keyword">if</span> (isLeap) <span class="type">System</span>.out.println(year + <span class="string">" is a leap year."</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(year + <span class="string">" is not a leap year."</span>);
    }
}`,
                    output: "Input a year: 2024\n2024 is a leap year."
                },
                {
                    question: "Write a Java program to input 5 numbers from keyboard and find their sum and average",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumAndAverage</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="keyword">int</span> sum = 0;
        <span class="type">System</span>.out.println(<span class="string">"Enter 5 numbers:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 5; i++) {
            sum += in.nextInt();
        }
        <span class="keyword">double</span> average = sum / 5.0;
        <span class="type">System</span>.out.println(<span class="string">"The sum of 5 no is : "</span> + sum);
        <span class="type">System</span>.out.println(<span class="string">"The Average is : "</span> + average);
    }
}`,
                    output: "Enter 5 numbers:\n1\n2\n3\n4\n5\nThe sum of 5 no is : 15\nThe Average is : 3.0"
                },
                {
                    question: "Write a program in Java to display the first 5 natural numbers",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">NaturalNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"The first 5 natural numbers are:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 5; i++) {
            <span class="type">System</span>.out.println(i);
        }
    }
}`,
                    output: "The first 5 natural numbers are:\n1\n2\n3\n4\n5"
                },
                {
                    question: "Write a java program to check vowel or consonant",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VowelConsonantCheck</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">char</span> ch = <span class="string">'i'</span>;
        <span class="keyword">if</span>(ch == <span class="string">'a'</span> || ch == <span class="string">'e'</span> || ch == <span class="string">'i'</span> || ch == <span class="string">'o'</span> || ch == <span class="string">'u'</span> ||
           ch == <span class="string">'A'</span> || ch == <span class="string">'E'</span> || ch == <span class="string">'I'</span> || ch == <span class="string">'O'</span> || ch == <span class="string">'U'</span>)
            <span class="type">System</span>.out.println(ch + <span class="string">" is vowel"</span>);
        <span class="keyword">else</span>
            <span class="type">System</span>.out.println(ch + <span class="string">" is consonant"</span>);
    }
}`,
                    output: "i is vowel"
                },
                {
                    question: "Write a Java program to display the cube of the number upto given an integer",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CubeOfNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input number of terms : "</span>);
        <span class="keyword">int</span> n = in.nextInt();
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= n; i++) {
            <span class="type">System</span>.out.println(<span class="string">"Number is : "</span> + i + <span class="string">" and cube of "</span> + i + <span class="string">" is : "</span> + (i*i*i));
        }
    }
}`,
                    output: "Input number of terms : 3\nNumber is : 1 and cube of 1 is : 1\nNumber is : 2 and cube of 2 is : 8\nNumber is : 3 and cube of 3 is : 27"
                },
                {
                    question: "Write a Java program to display the n terms of odd natural number and their sum",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">OddNaturalNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> i, n, sum = 0;
        <span class="type">System</span>.out.print(<span class="string">"Input number of terms is: "</span>);
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        n = in.nextInt();
        <span class="type">System</span>.out.println(<span class="string">"\nThe odd numbers are :"</span>);
        <span class="keyword">for</span> (i = 1; i <= n; i++) {
            <span class="type">System</span>.out.println(2 * i - 1);
            sum += 2 * i - 1;
        }
        <span class="type">System</span>.out.println(<span class="string">"The Sum of odd Natural Number upto "</span> + n + <span class="string">" terms is: "</span> + sum);
    }
}`,
                    output: "Input number of terms is: 5\n\nThe odd numbers are :\n1\n3\n5\n7\n9\nThe Sum of odd Natural Number upto 5 terms is: 25"
                },
                {
                    question: "Write a Java program to display the multiplication table of a given integer",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MultiplicationTable</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input a number: "</span>);
        <span class="keyword">int</span> num = in.nextInt();
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 10; i++) {
            <span class="type">System</span>.out.println(num + <span class="string">" X "</span> + i + <span class="string">" = "</span> + (num * i));
        }
    }
}`,
                    output: "Input a number: 5\n5 X 1 = 5\n5 X 2 = 10\n5 X 3 = 15\n5 X 4 = 20\n5 X 5 = 25\n5 X 6 = 30\n5 X 7 = 35\n5 X 8 = 40\n5 X 9 = 45\n5 X 10 = 50"
                },
                {
                    question: "Write a Java program that reads an integer and check whether it is negative, zero, or positive",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CheckNumber</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input a number: "</span>);
        <span class="keyword">int</span> num = in.nextInt();
        <span class="keyword">if</span> (num > 0) <span class="type">System</span>.out.println(<span class="string">"Number is positive"</span>);
        <span class="keyword">else if</span> (num < 0) <span class="type">System</span>.out.println(<span class="string">"Number is negative"</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(<span class="string">"Number is zero"</span>);
    }
}`,
                    output: "Input a number: -5\nNumber is negative"
                },
                {
                    question: "Write a Java program that reads an positive integer and count the number of digits",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountDigits</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input an integer: "</span>);
        <span class="keyword">int</span> num = in.nextInt();
        <span class="keyword">int</span> count = 0;
        <span class="keyword">while</span> (num != 0) {
            num /= 10;
            ++count;
        }
        <span class="type">System</span>.out.println(<span class="string">"Number of digits: "</span> + count);
    }
}`,
                    output: "Input an integer: 12345\nNumber of digits: 5"
                },
                {
                    question: "Write a Java program that accepts three numbers and check All numbers are equal or not",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CheckEqual</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input first number: "</span>);
        <span class="keyword">int</span> num1 = in.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input second number: "</span>);
        <span class="keyword">int</span> num2 = in.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input third number: "</span>);
        <span class="keyword">int</span> num3 = in.nextInt();
        <span class="keyword">if</span> (num1 == num2 && num2 == num3) {
            <span class="type">System</span>.out.println(<span class="string">"All numbers are equal"</span>);
        } <span class="keyword">else</span> {
            <span class="type">System</span>.out.println(<span class="string">"Numbers are not equal"</span>);
        }
    }
}`,
                    output: "Input first number: 25\nInput second number: 25\nInput third number: 25\nAll numbers are equal"
                },
                {
                    question: "Write a java program that accepts three numbers from the user and check if numbers are in “increasing” or “decreasing” order.",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CheckOrder</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input first number: "</span>);
        <span class="keyword">int</span> n1 = in.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input second number: "</span>);
        <span class="keyword">int</span> n2 = in.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input third number: "</span>);
        <span class="keyword">int</span> n3 = in.nextInt();
        <span class="keyword">if</span> (n1 < n2 && n2 < n3) <span class="type">System</span>.out.println(<span class="string">"Increasing order"</span>);
        <span class="keyword">else if</span> (n1 > n2 && n2 > n3) <span class="type">System</span>.out.println(<span class="string">"Decreasing order"</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(<span class="string">"Neither increasing or decreasing order"</span>);
    }
}`,
                    output: "Input first number: 10\nInput second number: 20\nInput third number: 30\nIncreasing order"
                },
                {
                    question: "Write a Java program that determines a student’s grade",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StudentGrade</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter marks: "</span>);
        <span class="keyword">int</span> marks = in.nextInt();
        <span class="keyword">char</span> grade;
        <span class="keyword">if</span> (marks >= 90) grade = <span class="string">'A'</span>;
        <span class="keyword">else if</span> (marks >= 80) grade = <span class="string">'B'</span>;
        <span class="keyword">else if</span> (marks >= 70) grade = <span class="string">'C'</span>;
        <span class="keyword">else if</span> (marks >= 60) grade = <span class="string">'D'</span>;
        <span class="keyword">else</span> grade = <span class="string">'F'</span>;
        <span class="type">System</span>.out.println(<span class="string">"Grade: "</span> + grade);
    }
}`,
                    output: "Enter marks: 85\nGrade: B"
                },
                {
                    question: "Write a Java program to create a simple calculator",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SimpleCalculator</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter two numbers: "</span>);
        <span class="keyword">double</span> first = in.nextDouble();
        <span class="keyword">double</span> second = in.nextDouble();
        <span class="type">System</span>.out.print(<span class="string">"Enter an operator (+, -, *, /): "</span>);
        <span class="keyword">char</span> operator = in.next().charAt(0);
        <span class="keyword">double</span> result;
        <span class="keyword">switch</span> (operator) {
            <span class="keyword">case</span> <span class="string">'+'</span>: result = first + second; <span class="keyword">break</span>;
            <span class="keyword">case</span> <span class="string">'-'</span>: result = first - second; <span class="keyword">break</span>;
            <span class="keyword">case</span> <span class="string">'*'</span>: result = first * second; <span class="keyword">break</span>;
            <span class="keyword">case</span> <span class="string">'/'</span>: result = first / second; <span class="keyword">break</span>;
            <span class="keyword">default</span>: <span class="type">System</span>.out.printf(<span class="string">"Error! operator is not correct"</span>); <span class="keyword">return</span>;
        }
        <span class="type">System</span>.out.printf(<span class="string">"%.1f %c %.1f = %.1f"</span>, first, operator, second, result);
    }
}`,
                    output: "Enter two numbers: 10 20\nEnter an operator (+, -, *, /): +\n10.0 + 20.0 = 30.0"
                },
                {
                    question: "Write a Java program to concatenate two string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ConcatenateStrings</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str1 = <span class="string">"Hello, "</span>;
        <span class="type">String</span> str2 = <span class="string">"World!"</span>;
        <span class="type">String</span> concatenated = str1 + str2;
        <span class="type">System</span>.out.println(<span class="string">"Concatenated string: "</span> + concatenated);
    }
}`,
                    output: "Concatenated string: Hello, World!"
                },
                {
                    question: "Write a Java program to convert all characters in a string to lowercase",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ToLowerCase</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> text = <span class="string">"This is a Test."</span>;
        <span class="type">System</span>.out.println(text.toLowerCase());
    }
}`,
                    output: "this is a test."
                },
                {
                    question: "Write a Java program to convert all characters in a string to uppercase",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ToUpperCase</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> text = <span class="string">"This is a Test."</span>;
        <span class="type">System</span>.out.println(text.toUpperCase());
    }
}`,
                    output: "THIS IS A TEST."
                },
                {
                    question: "Write a Java program to trim a string(remove whitespaces)",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TrimString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> text = <span class="string">"   Hello World   "</span>;
        <span class="type">System</span>.out.println(<span class="string">"Original: '"</span> + text + <span class="string">"'"</span>);
        <span class="type">System</span>.out.println(<span class="string">"Trimmed: '"</span> + text.trim() + <span class="string">"'"</span>);
    }
}`,
                    output: "Original: '   Hello World   '\nTrimmed: 'Hello World'"
                },
                {
                    question: "Write a Java program to get a substring of a given string between two specified positions",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">GetSubstring</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> text = <span class="string">"The quick brown fox"</span>;
        <span class="comment">// substring from index 4 (inclusive) to 9 (exclusive)</span>
        <span class="type">String</span> sub = text.substring(4, 9);
        <span class="type">System</span>.out.println(<span class="string">"Original: "</span> + text);
        <span class="type">System</span>.out.println(<span class="string">"Substring: "</span> + sub);
    }
}`,
                    output: "Original: The quick brown fox\nSubstring: quick"
                },
                {
                    question: "Write a Java program to replace all the ‘d’ characters with ‘f’ characters",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReplaceChar</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> text = <span class="string">"doodled"</span>;
        <span class="type">String</span> newText = text.replace(<span class="string">'d'</span>, <span class="string">'f'</span>);
        <span class="type">System</span>.out.println(<span class="string">"Original: "</span> + text);
        <span class="type">System</span>.out.println(<span class="string">"New: "</span> + newText);
    }
}`,
                    output: "Original: doodled\nNew: fooflef"
                },
                {
                    question: "Write a java program to get the length of a given string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringLength</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> text = <span class="string">"Hello World"</span>;
        <span class="keyword">int</span> length = text.length();
        <span class="type">System</span>.out.println(<span class="string">"The length of the string is: "</span> + length);
    }
}`,
                    output: "The length of the string is: 11"
                },
                {
                    question: "Write a java program to print current date and time in the specified format",
                    code: `<span class="keyword">import</span> java.text.SimpleDateFormat;
<span class="keyword">import</span> java.util.Date;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CurrentDateTime</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">SimpleDateFormat</span> formatter = <span class="keyword">new</span> <span class="type">SimpleDateFormat</span>(<span class="string">"dd/MM/yyyy HH:mm:ss"</span>);
        <span class="type">Date</span> date = <span class="keyword">new</span> <span class="type">Date</span>();
        <span class="type">System</span>.out.println(formatter.format(date));
    }
}`,
                    output: "21/05/2024 10:30:55"
                },
                {
                    question: "Write a Java program to get the character at the given index within the String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CharAtIndex</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java Exercises!"</span>;
        <span class="type">System</span>.out.println(<span class="string">"Original String = "</span> + str);
        <span class="keyword">int</span> index1 = 0;
        <span class="keyword">int</span> index2 = 10;
        <span class="keyword">char</span> char1 = str.charAt(index1);
        <span class="keyword">char</span> char2 = str.charAt(index2);
        <span class="type">System</span>.out.println(<span class="string">"The character at position "</span> + index1 + <span class="string">" is "</span> + char1);
        <span class="type">System</span>.out.println(<span class="string">"The character at position "</span> + index2 + <span class="string">" is "</span> + char2);
    }
}`,
                    output: "Original String = Java Exercises!\nThe character at position 0 is J\nThe character at position 10 is c"
                },
                {
                    question: "Write a java program to remove a particular character from a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RemoveCharacter</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"this is Java"</span>;
        <span class="type">System</span>.out.println(removeCharAt(str, 3));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="type">String</span> removeCharAt(<span class="type">String</span> s, <span class="keyword">int</span> pos) {
        <span class="keyword">return</span> s.substring(0, pos) + s.substring(pos + 1);
    }
}`,
                    output: "thi is Java"
                },
                {
                    question: "Write a java program to reverse a String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> original = <span class="string">"reverse"</span>;
        <span class="type">String</span> reversed = <span class="keyword">new</span> <span class="type">StringBuilder</span>(original).reverse().toString();
        <span class="type">System</span>.out.println(<span class="string">"Original: "</span> + original);
        <span class="type">System</span>.out.println(<span class="string">"Reversed: "</span> + reversed);
    }
}`,
                    output: "Original: reverse\nReversed: esrever"
                },
                {
                    question: "Write a java program to remove html tags from a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RemoveHtmlTags</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> textWithTags = <span class="string">"&lt;p&gt;This is a &lt;b&gt;paragraph&lt;/b&gt;.&lt;/p&gt;"</span>;
        <span class="type">String</span> textWithoutTags = textWithTags.replaceAll(<span class="string">"\\<.*?\\>"</span>, <span class="string">""</span>);
        <span class="type">System</span>.out.println(<span class="string">"Original: "</span> + textWithTags);
        <span class="type">System</span>.out.println(<span class="string">"Without tags: "</span> + textWithoutTags);
    }
}`,
                    output: "Original: &lt;p&gt;This is a &lt;b&gt;paragraph&lt;/b&gt;.&lt;/p&gt;\nWithout tags: This is a paragraph."
                },
                {
                    question: "Write a java program to count total number of lines from a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountLines</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Line 1\nLine 2\nLine 3"</span>;
        <span class="keyword">long</span> lineCount = str.lines().count();
        <span class="type">System</span>.out.println(<span class="string">"Total number of lines: "</span> + lineCount);
    }
}`,
                    output: "Total number of lines: 3"
                },
                {
                    question: "Write a Java program to sum values of an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] myArray = {1, 2, 3, 4, 5};
        <span class="keyword">int</span> sum = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i : myArray)
            sum += i;
        <span class="type">System</span>.out.println(<span class="string">"The sum is "</span> + sum);
    }
}`,
                    output: "The sum is 15"
                },
                {
                    question: "Write a Java program to find the index of an array element",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FindIndex</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] myArray = {25, 14, 56, 15, 36};
        <span class="keyword">int</span> elementToFind = 56;
        <span class="keyword">int</span> index = -1;
        <span class="keyword">for</span>(<span class="keyword">int</span> i = 0; i < myArray.length; i++) {
            <span class="keyword">if</span>(myArray[i] == elementToFind) {
                index = i;
                <span class="keyword">break</span>;
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Index of "</span> + elementToFind + <span class="string">" is: "</span> + index);
    }
}`,
                    output: "Index of 56 is: 2"
                },
                {
                    question: "Write a Java program to calculate the average value of array elements",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AverageArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] numbers = {2, -9, 0, 5, 12, -25, 22, 9, 8, 12};
        <span class="keyword">double</span> sum = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> number: numbers) {
           sum += number;
        }
        <span class="keyword">double</span> average = sum / numbers.length;
        <span class="type">System</span>.out.format(<span class="string">"The average is: %.2f"</span>, average);
    }
}`,
                    output: "The average is: 3.60"
                },
                {
                    question: "Write a Java program to test if an array contains a specific value",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ContainsValue</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
       <span class="keyword">int</span>[] myArray = {1789, 2035, 1899, 1456, 2013};
       <span class="keyword">int</span> valueToFind = 1899;
       <span class="keyword">boolean</span> found = <span class="keyword">false</span>;
       <span class="keyword">for</span> (<span class="keyword">int</span> n : myArray) {
          <span class="keyword">if</span> (n == valueToFind) {
              found = <span class="keyword">true</span>;
              <span class="keyword">break</span>;
          }
       }
       <span class="type">System</span>.out.println(<span class="string">"Array contains "</span> + valueToFind + <span class="string">": "</span> + found);
    }
}`,
                    output: "Array contains 1899: true"
                },
                {
                    question: "Write a Java program to find the maximum and minimum value of an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MinMaxArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] myArray = {25, 14, 56, 15, 36, 2, 100};
        <span class="keyword">int</span> min = myArray[0];
        <span class="keyword">int</span> max = myArray[0];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i < myArray.length; i++) {
            <span class="keyword">if</span> (myArray[i] < min) min = myArray[i];
            <span class="keyword">if</span> (myArray[i] > max) max = myArray[i];
        }
        <span class="type">System</span>.out.println(<span class="string">"Minimum value = "</span> + min);
        <span class="type">System</span>.out.println(<span class="string">"Maximum value = "</span> + max);
    }
}`,
                    output: "Minimum value = 2\nMaximum value = 100"
                },
                {
                    question: "Write a Java program to insert an element (specific position) into an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">InsertElement</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
       <span class="keyword">int</span>[] myArray = {25, 14, 56, 15, 36};
       <span class="keyword">int</span> indexToInsert = 2;
       <span class="keyword">int</span> valueToInsert = 5;
       <span class="keyword">for</span>(<span class="keyword">int</span> i = myArray.length - 1; i > indexToInsert; i--){
         myArray[i] = myArray[i-1];
       }
       myArray[indexToInsert] = valueToInsert;
       <span class="type">System</span>.out.println(<span class="string">"New Array: "</span> + <span class="type">Arrays</span>.toString(myArray));
   }
}`,
                    output: "New Array: [25, 14, 5, 56, 15]"
                },
                {
                    question: "Write a Java program to reverse an array of integer values",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] myArray = {1, 2, 3, 4, 5};
        <span class="type">System</span>.out.println(<span class="string">"Original array : "</span> + <span class="type">Arrays</span>.toString(myArray));
        <span class="keyword">for</span>(<span class="keyword">int</span> i = 0; i < myArray.length / 2; i++) {
            <span class="keyword">int</span> temp = myArray[i];
            myArray[i] = myArray[myArray.length - i - 1];
            myArray[myArray.length - i - 1] = temp;
        }
        <span class="type">System</span>.out.println(<span class="string">"Reverse array : "</span> + <span class="type">Arrays</span>.toString(myArray));
    }
}`,
                    output: "Original array : [1, 2, 3, 4, 5]\nReverse array : [5, 4, 3, 2, 1]"
                },
                {
                    question: "Write a Java program to find the common elements between two arrays",
                    code: `<span class="keyword">import</span> java.util.HashSet;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CommonElements</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span>[] array1 = {<span class="string">"Python"</span>, <span class="string">"JAVA"</span>, <span class="string">"PHP"</span>, <span class="string">"C#"</span>};
        <span class="type">String</span>[] array2 = {<span class="string">"MySQL"</span>, <span class="string">"SQL"</span>, <span class="string">"JAVA"</span>, <span class="string">"C#"</span>};
        <span class="type">HashSet</span>&lt;<span class="type">String</span>&gt; set = <span class="keyword">new</span> <span class="type">HashSet</span>&lt;&gt;();
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < array1.length; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < array2.length; j++) {
                <span class="keyword">if</span>(array1[i].equals(array2[j])) {
                    set.add(array1[i]);
                }
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Common element is : "</span> + (set));
    }
}`,
                    output: "Common element is : [JAVA, C#]"
                },
                {
                    question: "Write a Java program to find the duplicate values of an array of integer values",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FindDuplicates</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] myArray = {1, 2, 5, 5, 6, 6, 7, 2};
        <span class="type">System</span>.out.print(<span class="string">"Duplicate elements are: "</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < myArray.length - 1; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = i + 1; j < myArray.length; j++) {
                <span class="keyword">if</span> ((myArray[i] == myArray[j]) && (i != j)) {
                    <span class="type">System</span>.out.print(myArray[j] + <span class="string">" "</span>);
                }
            }
        }
    }
}`,
                    output: "Duplicate elements are: 2 5 6 "
                },
                {
                    question: "Write a Java program to convert an array to ArrayList",
                    code: `<span class="keyword">import</span> java.util.ArrayList;
<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">import</span> java.util.List;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ArrayToArrayList</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span>[] array = {<span class="string">"Java"</span>, <span class="string">"Python"</span>, <span class="string">"C++"</span>};
        <span class="type">System</span>.out.println(<span class="string">"Array: "</span> + <span class="type">Arrays</span>.toString(array));
        <span class="type">List</span>&lt;<span class="type">String</span>&gt; list = <span class="keyword">new</span> <span class="type">ArrayList</span>&lt;&gt;(<span class="type">Arrays</span>.asList(array));
        <span class="type">System</span>.out.println(<span class="string">"ArrayList: "</span> + list);
    }
}`,
                    output: "Array: [Java, Python, C++]\nArrayList: [Java, Python, C++]"
                },
                {
                    question: "Write a Java program to add two matrices of the same size",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AddMatrices</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[][] firstMatrix = { {2, 3, 4}, {5, 2, 3} };
        <span class="keyword">int</span>[][] secondMatrix = { {-4, 5, 3}, {5, 6, 3} };
        <span class="keyword">int</span> rows = 2, columns = 3;
        <span class="keyword">int</span>[][] sum = <span class="keyword">new</span> <span class="keyword">int</span>[rows][columns];

        <span class="keyword">for</span>(<span class="keyword">int</span> i = 0; i < rows; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < columns; j++) {
                sum[i][j] = firstMatrix[i][j] + secondMatrix[i][j];
            }
        }

        <span class="type">System</span>.out.println(<span class="string">"Sum of two matrices is: "</span>);
        <span class="keyword">for</span>(<span class="keyword">int</span>[] row : sum) {
            <span class="keyword">for</span> (<span class="keyword">int</span> column : row) {
                <span class="type">System</span>.out.print(column + <span class="string">"    "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "Sum of two matrices is: \n-2    8    7    \n10    8    6    "
                },
                {
                    question: "Write a Java program to find second largest number from the array",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SecondLargest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {10, 20, 25, 63, 96, 57};
        <span class="type">Arrays</span>.sort(array);
        <span class="type">System</span>.out.println(<span class="string">"Second largest number is: "</span> + array[array.length - 2]);
    }
}`,
                    output: "Second largest number is: 63"
                },
                {
                    question: "Write a Java program to find second lowest number from the array",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SecondLowest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {10, 20, 25, 63, 96, 57};
        <span class="type">Arrays</span>.sort(array);
        <span class="type">System</span>.out.println(<span class="string">"Second lowest number is: "</span> + array[1]);
    }
}`,
                    output: "Second lowest number is: 20"
                },
                {
                    question: "Write a Java program to find the number of even and odd integers in a given array of integers",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountEvenOddInArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {5, 7, 2, 4, 9, 10, 12};
        <span class="keyword">int</span> evenCount = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> num : array) {
            <span class="keyword">if</span> (num % 2 == 0) {
                evenCount++;
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Number of even integers: "</span> + evenCount);
        <span class="type">System</span>.out.println(<span class="string">"Number of odd integers: "</span> + (array.length - evenCount));
    }
}`,
                    output: "Number of even integers: 4\nNumber of odd integers: 3"
                },
                {
                    question: "Write a Java program to get the difference between the largest and smallest values in an array of integers",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DifferenceMinMax</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {5, 7, 2, 4, 9, 12};
        <span class="type">Arrays</span>.sort(array);
        <span class="keyword">int</span> difference = array[array.length - 1] - array[0];
        <span class="type">System</span>.out.println(<span class="string">"Difference is: "</span> + difference);
    }
}`,
                    output: "Difference is: 10"
                },
                {
                    question: "Write a Java program to segregate all 0s on left side and all 1s on right side of a given array of 0s and 1s",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SegregateZerosOnes</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {0, 1, 0, 1, 1, 0, 1, 0};
        <span class="keyword">int</span> left = 0, right = array.length - 1;
        <span class="keyword">while</span> (left < right) {
            <span class="keyword">while</span> (array[left] == 0 && left < right) left++;
            <span class="keyword">while</span> (array[right] == 1 && left < right) right--;
            <span class="keyword">if</span> (left < right) {
                array[left] = 0;
                array[right] = 1;
                left++;
                right--;
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Array after segregation: "</span> + <span class="type">Arrays</span>.toString(array));
    }
}`,
                    output: "Array after segregation: [0, 0, 0, 0, 1, 1, 1, 1]"
                },
                {
                    question: "Write a Java program to cyclically rotate a given array clockwise by one",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RotateArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {1, 2, 3, 4, 5};
        <span class="keyword">int</span> last = array[array.length - 1];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = array.length - 1; i > 0; i--) {
            array[i] = array[i - 1];
        }
        array[0] = last;
        <span class="type">System</span>.out.println(<span class="string">"Rotated Array: "</span> + <span class="type">Arrays</span>.toString(array));
    }
}`,
                    output: "Rotated Array: [5, 1, 2, 3, 4]"
                },
                {
                    question: "java program to print all unique element in an array",
                    code: `<span class="keyword">import</span> java.util.HashSet;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">UniqueElements</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {1, 2, 3, 2, 4, 5, 1, 6};
        <span class="type">HashSet</span>&lt;<span class="type">Integer</span>&gt; unique = <span class="keyword">new</span> <span class="type">HashSet</span>&lt;&gt;();
        <span class="type">System</span>.out.print(<span class="string">"Unique elements: "</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> num : array) {
            <span class="keyword">if</span> (unique.add(num)) {
                <span class="type">System</span>.out.print(num + <span class="string">" "</span>);
            }
        }
    }
}`,
                    output: "Unique elements: 1 2 3 4 5 6 "
                },
                {
                    question: "Write a Java Program to Sort the Array in an Ascending Order",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SortAscending</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {5, 2, 8, 1, 9};
        <span class="type">Arrays</span>.sort(array);
        <span class="type">System</span>.out.println(<span class="string">"Sorted Array: "</span> + <span class="type">Arrays</span>.toString(array));
    }
}`,
                    output: "Sorted Array: [1, 2, 5, 8, 9]"
                },
                {
                    question: "Write a Java Program to Sort the Array in an Descending Order",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">import</span> java.util.Collections;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SortDescending</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Integer</span>[] array = {5, 2, 8, 1, 9}; <span class="comment">// Use Integer wrapper class</span>
        <span class="type">Arrays</span>.sort(array, <span class="type">Collections</span>.reverseOrder());
        <span class="type">System</span>.out.println(<span class="string">"Sorted Array: "</span> + <span class="type">Arrays</span>.toString(array));
    }
}`,
                    output: "Sorted Array: [9, 8, 5, 2, 1]"
                },
                {
                    question: "Write a Java Program to Sort Names in an Alphabetical Order",
                    code: `<span class="keyword">import</span> java.util.Arrays;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SortNames</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span>[] names = {<span class="string">"Charlie"</span>, <span class="string">"Alice"</span>, <span class="string">"Bob"</span>, <span class="string">"David"</span>};
        <span class="type">Arrays</span>.sort(names);
        <span class="type">System</span>.out.println(<span class="string">"Sorted Names: "</span> + <span class="type">Arrays</span>.toString(names));
    }
}`,
                    output: "Sorted Names: [Alice, Bob, Charlie, David]"
                },
                {
                    question: "Write a Java Program to Display Transpose Matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TransposeMatrix</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[][] matrix = { {1, 2, 3}, {4, 5, 6} };
        <span class="keyword">int</span> rows = 2, cols = 3;
        <span class="keyword">int</span>[][] transpose = <span class="keyword">new</span> <span class="keyword">int</span>[cols][rows];
        <span class="keyword">for</span>(<span class="keyword">int</span> i = 0; i < rows; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < cols; j++) {
                transpose[j][i] = matrix[i][j];
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Transpose of the matrix:"</span>);
        <span class="keyword">for</span>(<span class="keyword">int</span>[] row : transpose) {
            <span class="keyword">for</span> (<span class="keyword">int</span> col : row) {
                <span class="type">System</span>.out.print(col + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "Transpose of the matrix:\n1 4 \n2 5 \n3 6 "
                },
                {
                    question: "Write a Java Program to Search Key Elements in an Array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SearchElement</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] array = {10, 20, 30, 40, 50};
        <span class="keyword">int</span> key = 30;
        <span class="keyword">boolean</span> found = <span class="keyword">false</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < array.length; i++) {
            <span class="keyword">if</span> (array[i] == key) {
                <span class="type">System</span>.out.println(<span class="string">"Element found at index: "</span> + i);
                found = <span class="keyword">true</span>;
                <span class="keyword">break</span>;
            }
        }
        <span class="keyword">if</span> (!found) {
            <span class="type">System</span>.out.println(<span class="string">"Element not found."</span>);
        }
    }
}`,
                    output: "Element found at index: 2"
                },
                {
                    question: "Write a Java Program to Accept the Marks of a Student and find Total Marks and Percentage",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StudentMarks</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter number of subjects: "</span>);
        <span class="keyword">int</span> n = sc.nextInt();
        <span class="keyword">double</span> totalMarks = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= n; i++) {
            <span class="type">System</span>.out.print(<span class="string">"Enter marks for subject "</span> + i + <span class="string">": "</span>);
            totalMarks += sc.nextDouble();
        }
        <span class="keyword">double</span> percentage = (totalMarks / (n * 100)) * 100;
        <span class="type">System</span>.out.println(<span class="string">"Total Marks: "</span> + totalMarks);
        <span class="type">System</span>.out.format(<span class="string">"Percentage: %.2f%%"</span>, percentage);
    }
}`,
                    output: "Enter number of subjects: 5\nEnter marks for subject 1: 80\nEnter marks for subject 2: 90\nEnter marks for subject 3: 75\nEnter marks for subject 4: 85\nEnter marks for subject 5: 95\nTotal Marks: 425.0\nPercentage: 85.00%"
                },
                {
                    question: "Write a java program to print numbers from 1 to 10 using loop",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PrintNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Numbers from 1 to 10:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 10; i++) {
            <span class="type">System</span>.out.println(i);
        }
    }
}`,
                    output: "Numbers from 1 to 10:\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10"
                },
                {
                    question: "Write a java program to calculate the sum of first 10 natural number using loop",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumFirstTen</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> sum = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 10; i++) {
            sum += i;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum of first 10 natural numbers is: "</span> + sum);
    }
}`,
                    output: "Sum of first 10 natural numbers is: 55"
                },
                {
                    question: "Write a Java program to print multiplication table of given number",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MultiplicationTableLoop</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter number: "</span>);
        <span class="keyword">int</span> num = sc.nextInt();
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= 10; i++) {
            <span class="type">System</span>.out.println(num + <span class="string">" * "</span> + i + <span class="string">" = "</span> + (num * i));
        }
    }
}`,
                    output: "Enter number: 8\n8 * 1 = 8\n8 * 2 = 16\n8 * 3 = 24\n8 * 4 = 32\n8 * 5 = 40\n8 * 6 = 48\n8 * 7 = 56\n8 * 8 = 64\n8 * 9 = 72\n8 * 10 = 80"
                },
                {
                    question: "Write a Java program to find the factorial value of any number entered through the keyboard",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FactorialInput</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a number: "</span>);
        <span class="keyword">int</span> num = sc.nextInt();
        <span class="keyword">long</span> factorial = 1;
        <span class="keyword">for</span>(<span class="keyword">int</span> i = 1; i <= num; ++i) {
            factorial *= i;
        }
        <span class="type">System</span>.out.printf(<span class="string">"Factorial of %d = %d"</span>, num, factorial);
    }
}`,
                    output: "Enter a number: 6\nFactorial of 6 = 720"
                },
                {
                    question: "Write a Java program that prompts the user to input an integer and then outputs the number with the digits reversed order",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseNumber</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter an integer: "</span>);
        <span class="keyword">int</span> num = sc.nextInt();
        <span class="keyword">int</span> reversed = 0;
        <span class="keyword">while</span>(num != 0) {
            <span class="keyword">int</span> digit = num % 10;
            reversed = reversed * 10 + digit;
            num /= 10;
        }
        <span class="type">System</span>.out.println(<span class="string">"Reversed Number: "</span> + reversed);
    }
}`,
                    output: "Enter an integer: 1234\nReversed Number: 4321"
                },
                {
                    question: "Write a Java program that reads a set of integers, and then prints the sum of the even and odd integers using loop",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumEvenOdd</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"How many numbers to enter? "</span>);
        <span class="keyword">int</span> count = sc.nextInt();
        <span class="keyword">int</span> evenSum = 0, oddSum = 0;
        <span class="type">System</span>.out.println(<span class="string">"Enter the numbers:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < count; i++) {
            <span class="keyword">int</span> num = sc.nextInt();
            <span class="keyword">if</span> (num % 2 == 0) evenSum += num;
            <span class="keyword">else</span> oddSum += num;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum of even numbers: "</span> + evenSum);
        <span class="type">System</span>.out.println(<span class="string">"Sum of odd numbers: "</span> + oddSum);
    }
}`,
                    output: "How many numbers to enter? 5\nEnter the numbers:\n2\n3\n4\n5\n6\nSum of even numbers: 12\nSum of odd numbers: 8"
                },
                {
                    question: "Write a Java program to check whether the number is a prime number or not",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PrimeCheckLoop</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a number: "</span>);
        <span class="keyword">int</span> num = sc.nextInt();
        <span class="keyword">boolean</span> isPrime = <span class="keyword">true</span>;
        <span class="keyword">if</span> (num <= 1) isPrime = <span class="keyword">false</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 2; i <= <span class="type">Math</span>.sqrt(num); i++) {
            <span class="keyword">if</span> (num % i == 0) {
                isPrime = <span class="keyword">false</span>;
                <span class="keyword">break</span>;
            }
        }
        <span class="keyword">if</span> (isPrime) <span class="type">System</span>.out.println(num + <span class="string">" is a prime number."</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(num + <span class="string">" is not a prime number."</span>);
    }
}`,
                    output: "Enter a number: 29\n29 is a prime number."
                },
                {
                    question: "Write a Java program to calculate HCF of Two given numbers using loop",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HCF</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> n1 = 36, n2 = 60;
        <span class="keyword">int</span> hcf = 1;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= n1 && i <= n2; i++) {
            <span class="keyword">if</span> (n1 % i == 0 && n2 % i == 0) {
                hcf = i;
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"HCF of "</span> + n1 + <span class="string">" and "</span> + n2 + <span class="string">" is "</span> + hcf);
    }
}`,
                    output: "HCF of 36 and 60 is 12"
                },
                {
                    question: "Write a Java program to enter the numbers till the user wants and at the end it should display the count of positive, negative and zeros",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="keyword">int</span> positive = 0, negative = 0, zeros = 0;
        <span class="keyword">char</span> choice;
        <span class="keyword">do</span> {
            <span class="type">System</span>.out.print(<span class="string">"Enter a number: "</span>);
            <span class="keyword">int</span> num = sc.nextInt();
            <span class="keyword">if</span> (num > 0) positive++;
            <span class="keyword">else if</span> (num < 0) negative++;
            <span class="keyword">else</span> zeros++;
            <span class="type">System</span>.out.print(<span class="string">"Continue? (y/n): "</span>);
            choice = sc.next().charAt(0);
        } <span class="keyword">while</span> (choice == <span class="string">'y'</span> || choice == <span class="string">'Y'</span>);
        <span class="type">System</span>.out.println(<span class="string">"Positives: "</span> + positive + <span class="string">", Negatives: "</span> + negative + <span class="string">", Zeros: "</span> + zeros);
    }
}`,
                    output: "Enter a number: 10\nContinue? (y/n): y\nEnter a number: -5\nContinue? (y/n): y\nEnter a number: 0\nContinue? (y/n): n\nPositives: 1, Negatives: 1, Zeros: 1"
                },
                {
                    question: "Write a Java program to enter the numbers till the user wants and at the end the program should display the largest and smallest numbers entered",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LargestSmallest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="keyword">int</span> smallest = <span class="type">Integer</span>.MAX_VALUE;
        <span class="keyword">int</span> largest = <span class="type">Integer</span>.MIN_VALUE;
        <span class="keyword">char</span> choice;
        <span class="keyword">do</span> {
            <span class="type">System</span>.out.print(<span class="string">"Enter a number: "</span>);
            <span class="keyword">int</span> num = sc.nextInt();
            <span class="keyword">if</span> (num < smallest) smallest = num;
            <span class="keyword">if</span> (num > largest) largest = num;
            <span class="type">System</span>.out.print(<span class="string">"Continue? (y/n): "</span>);
            choice = sc.next().charAt(0);
        } <span class="keyword">while</span> (choice == <span class="string">'y'</span> || choice == <span class="string">'Y'</span>);
        <span class="type">System</span>.out.println(<span class="string">"Smallest: "</span> + smallest + <span class="string">", Largest: "</span> + largest);
    }
}`,
                    output: "Enter a number: 50\nContinue? (y/n): y\nEnter a number: 10\nContinue? (y/n): y\nEnter a number: 99\nContinue? (y/n): n\nSmallest: 10, Largest: 99"
                },
                {
                    question: "Write a Java program to print out all Armstrong numbers between 1 to 600 using loop",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ArmstrongNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Armstrong numbers between 1 and 600:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> num = 1; num <= 600; num++) {
            <span class="keyword">int</span> originalNum = num, remainder, result = 0, n = 0;
            <span class="keyword">for</span> (<span class="keyword">int</span> temp = num; temp != 0; temp /= 10, ++n); <span class="comment">// count digits</span>
            <span class="keyword">for</span> (<span class="keyword">int</span> temp = num; temp != 0; temp /= 10) {
                remainder = temp % 10;
                result += <span class="type">Math</span>.pow(remainder, n);
            }
            <span class="keyword">if</span> (result == num) {
                <span class="type">System</span>.out.print(num + <span class="string">" "</span>);
            }
        }
    }
}`,
                    output: "Armstrong numbers between 1 and 600:\n1 2 3 4 5 6 7 8 9 153 370 371 407 "
                },
                {
                    question: "Write a java program to count total number of notes in entered amount using loop",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountNotes</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter amount: "</span>);
        <span class="keyword">int</span> amount = sc.nextInt();
        <span class="keyword">int</span>[] notes = {500, 200, 100, 50, 20, 10, 5, 2, 1};
        <span class="keyword">int</span>[] noteCounter = <span class="keyword">new</span> <span class="keyword">int</span>[9];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 9; i++) {
            <span class="keyword">if</span> (amount >= notes[i]) {
                noteCounter[i] = amount / notes[i];
                amount = amount % notes[i];
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Note counts:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 9; i++) {
            <span class="keyword">if</span> (noteCounter[i] != 0) {
                <span class="type">System</span>.out.println(notes[i] + <span class="string">" : "</span> + noteCounter[i]);
            }
        }
    }
}`,
                    output: "Enter amount: 868\nNote counts:\n500 : 1\n200 : 1\n100 : 1\n50 : 1\n10 : 1\n5 : 1\n2 : 1\n1 : 1"
                },
                {
                    question: "Write a Java program to print Fibonacci series of n terms where n is input by user using loop",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FibonacciSeries</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter number of terms: "</span>);
        <span class="keyword">int</span> n = sc.nextInt();
        <span class="keyword">int</span> t1 = 0, t2 = 1;
        <span class="type">System</span>.out.print(<span class="string">"First "</span> + n + <span class="string">" terms: "</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= n; ++i) {
            <span class="type">System</span>.out.print(t1 + <span class="string">" "</span>);
            <span class="keyword">int</span> sum = t1 + t2;
            t1 = t2;
            t2 = sum;
        }
    }
}`,
                    output: "Enter number of terms: 10\nFirst 10 terms: 0 1 1 2 3 5 8 13 21 34 "
                },
                {
                    question: "Write a java program to calculate the sum of following series where n is input by user: 1 + 1/2 + 1/3 + ... + 1/n",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HarmonicSeries</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter the number of terms: "</span>);
        <span class="keyword">int</span> n = sc.nextInt();
        <span class="keyword">double</span> sum = 0.0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i <= n; i++) {
            sum += 1.0 / i;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum of series: "</span> + sum);
    }
}`,
                    output: "Enter the number of terms: 5\nSum of series: 2.283333333333333"
                },
                {
                    question: "Write a Java method to compute the average of three numbers",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AverageMethod</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input the first number: "</span>);
        <span class="keyword">double</span> x = in.nextDouble();
        <span class="type">System</span>.out.print(<span class="string">"Input the second number: "</span>);
        <span class="keyword">double</span> y = in.nextDouble();
        <span class="type">System</span>.out.print(<span class="string">"Input the third number: "</span>);
        <span class="keyword">double</span> z = in.nextDouble();
        <span class="type">System</span>.out.print(<span class="string">"The average value is "</span> + average(x, y, z) + <span class="string">"\n"</span>);
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">double</span> average(<span class="keyword">double</span> x, <span class="keyword">double</span> y, <span class="keyword">double</span> z) {
        <span class="keyword">return</span> (x + y + z) / 3;
    }
}`,
                    output: "Input the first number: 10\nInput the second number: 20\nInput the third number: 30\nThe average value is 20.0"
                },
                {
                    question: "Write a Java method to find the smallest number among three numbers",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SmallestOfThree</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input the first number: "</span>);
        <span class="keyword">double</span> x = in.nextDouble();
        <span class="type">System</span>.out.print(<span class="string">"Input the second number: "</span>);
        <span class="keyword">double</span> y = in.nextDouble();
        <span class="type">System</span>.out.print(<span class="string">"Input the third number: "</span>);
        <span class="keyword">double</span> z = in.nextDouble();
        <span class="type">System</span>.out.print(<span class="string">"The smallest value is "</span> + smallest(x, y, z) + <span class="string">"\n"</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">double</span> smallest(<span class="keyword">double</span> x, <span class="keyword">double</span> y, <span class="keyword">double</span> z) {
        <span class="keyword">return</span> <span class="type">Math</span>.min(<span class="type">Math</span>.min(x, y), z);
    }
}`,
                    output: "Input the first number: 25\nInput the second number: 37\nInput the third number: 29\nThe smallest value is 25.0"
                },
                {
                    question: "Write a Java method to count all words in a string",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountWords</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input the string: "</span>);
        <span class="type">String</span> str = in.nextLine();
        <span class="type">System</span>.out.print(<span class="string">"Number of words in the string: "</span> + countWords(str) + <span class="string">"\n"</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">int</span> countWords(<span class="type">String</span> str) {
        <span class="keyword">if</span> (str == <span class="keyword">null</span> || str.isEmpty()) {
            <span class="keyword">return</span> 0;
        }
        <span class="type">String</span>[] words = str.trim().split(<span class="string">"\\s+"</span>);
        <span class="keyword">return</span> words.length;
    }
}`,
                    output: "Input the string: The quick brown fox jumps over the lazy dog.\nNumber of words in the string: 9"
                },
                {
                    question: "Write a Java method to count all vowels in a string",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountVowels</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input the string: "</span>);
        <span class="type">String</span> str = in.nextLine();
        <span class="type">System</span>.out.print(<span class="string">"Number of Vowels in the string: "</span> + countVowels(str) + <span class="string">"\n"</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">int</span> countVowels(<span class="type">String</span> str) {
        <span class="keyword">int</span> count = 0;
        <span class="keyword">for</span> (<span class="keyword">char</span> ch : str.toLowerCase().toCharArray()) {
            <span class="keyword">if</span> (ch == <span class="string">'a'</span> || ch == <span class="string">'e'</span> || ch == <span class="string">'i'</span> || ch == <span class="string">'o'</span> || ch == <span class="string">'u'</span>) {
                count++;
            }
        }
        <span class="keyword">return</span> count;
    }
}`,
                    output: "Input the string: The quick brown fox\nNumber of Vowels in the string: 5"
                },
                {
                    question: "Write a Java method to compute the sum of the digits in an integer",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumDigitsMethod</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input an integer: "</span>);
        <span class="keyword">int</span> digits = in.nextInt();
        <span class="type">System</span>.out.println(<span class="string">"The sum is "</span> + sumDigits(digits));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">int</span> sumDigits(<span class="keyword">int</span> n) {
        <span class="keyword">int</span> sum = 0;
        <span class="keyword">while</span> (n != 0) {
            sum += n % 10;
            n /= 10;
        }
        <span class="keyword">return</span> sum;
    }
}`,
                    output: "Input an integer: 25\nThe sum is 7"
                },
                {
                    question: "Write a Java method to check whether a year entered by the user is a leap year or not",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LeapYearMethod</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> in = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input a year: "</span>);
        <span class="keyword">int</span> year = in.nextInt();
        <span class="type">System</span>.out.println(isLeapYear(year));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isLeapYear(<span class="keyword">int</span> year) {
        <span class="keyword">return</span> ((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0);
    }
}`,
                    output: "Input a year: 2024\ntrue"
                },
                {
                    question: "Write a Java method to calculate the area of a triangle",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TriangleAreaMethod</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Area is "</span> + triangleArea(10, 15));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">double</span> triangleArea(<span class="keyword">double</span> base, <span class="keyword">double</span> height) {
        <span class="keyword">return</span> (base * height) / 2;
    }
}`,
                    output: "Area is 75.0"
                },
                {
                    question: "Write a Java method to find the area of a pentagon",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PentagonArea</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> input = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Input the number of sides: "</span>);
        <span class="keyword">int</span> n = input.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Input the side: "</span>);
        <span class="keyword">double</span> s = input.nextDouble();
        <span class="type">System</span>.out.println(<span class="string">"The area of the pentagon is "</span> + pentagonArea(n, s));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">double</span> pentagonArea(<span class="keyword">int</span> n, <span class="keyword">double</span> s) {
        <span class="keyword">return</span> (n * s * s) / (4 * <span class="type">Math</span>.tan(<span class="type">Math</span>.PI / n));
    }
}`,
                    output: "Input the number of sides: 5\nInput the side: 6\nThe area of the pentagon is 61.93718642120281"
                },
                {
                    question: "Write a Java method to find number is even number or not",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IsEvenMethod</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Is 10 even? "</span> + isEven(10));
        <span class="type">System</span>.out.println(<span class="string">"Is 7 even? "</span> + isEven(7));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isEven(<span class="keyword">int</span> number) {
        <span class="keyword">return</span> number % 2 == 0;
    }
}`,
                    output: "Is 10 even? true\nIs 7 even? false"
                },
                {
                    question: "Write a Java method to check numbers is palindrome number or not",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IsPalindromeMethod</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Is 121 a palindrome? "</span> + isPalindrome(121));
        <span class="type">System</span>.out.println(<span class="string">"Is 123 a palindrome? "</span> + isPalindrome(123));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isPalindrome(<span class="keyword">int</span> num) {
        <span class="keyword">int</span> reversedNum = 0, remainder;
        <span class="keyword">int</span> originalNum = num;
        <span class="keyword">while</span> (num != 0) {
            remainder = num % 10;
            reversedNum = reversedNum * 10 + remainder;
            num /= 10;
        }
        <span class="keyword">return</span> originalNum == reversedNum;
    }
}`,
                    output: "Is 121 a palindrome? true\nIs 123 a palindrome? false"
                },
                {
                    question: "Write a Java method to displays prime numbers between 1 to 20",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PrimeNumbersMethod</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        displayPrimes(1, 20);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> displayPrimes(<span class="keyword">int</span> start, <span class="keyword">int</span> end) {
        <span class="type">System</span>.out.println(<span class="string">"Prime numbers between "</span> + start + <span class="string">" and "</span> + end + <span class="string">":"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = start; i <= end; i++) {
            <span class="keyword">if</span> (isPrime(i)) {
                <span class="type">System</span>.out.print(i + <span class="string">" "</span>);
            }
        }
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isPrime(<span class="keyword">int</span> num) {
        <span class="keyword">if</span> (num <= 1) <span class="keyword">return</span> <span class="keyword">false</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 2; i <= <span class="type">Math</span>.sqrt(num); i++) {
            <span class="keyword">if</span> (num % i == 0) <span class="keyword">return</span> <span class="keyword">false</span>;
        }
        <span class="keyword">return</span> <span class="keyword">true</span>;
    }
}`,
                    output: "Prime numbers between 1 and 20:\n2 3 5 7 11 13 17 19 "
                },
                {
                    question: "Write a Java method to find GCD and LCM of Two Numbers",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">GcdLcm</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a = 12, b = 18;
        <span class="keyword">int</span> gcd = findGcd(a, b);
        <span class="keyword">int</span> lcm = (a * b) / gcd;
        <span class="type">System</span>.out.println(<span class="string">"GCD: "</span> + gcd);
        <span class="type">System</span>.out.println(<span class="string">"LCM: "</span> + lcm);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">int</span> findGcd(<span class="keyword">int</span> a, <span class="keyword">int</span> b) {
        <span class="keyword">if</span> (b == 0) <span class="keyword">return</span> a;
        <span class="keyword">return</span> findGcd(b, a % b);
    }
}`,
                    output: "GCD: 6\nLCM: 36"
                },
                {
                    question: "Write a Java method to find factorial using recursion in java",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FactorialRecursion</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Factorial of 5 is: "</span> + factorial(5));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">long</span> factorial(<span class="keyword">int</span> n) {
        <span class="keyword">if</span> (n == 0) <span class="keyword">return</span> 1;
        <span class="keyword">else</span> <span class="keyword">return</span> n * factorial(n - 1);
    }
}`,
                    output: "Factorial of 5 is: 120"
                },
                {
                    question: "Write a Java program to reverse an integer number",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseInteger</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> num = 12345;
        <span class="keyword">int</span> reversed = 0;
        <span class="keyword">while</span>(num != 0) {
            <span class="keyword">int</span> digit = num % 10;
            reversed = reversed * 10 + digit;
            num /= 10;
        }
        <span class="type">System</span>.out.println(<span class="string">"Reversed Number: "</span> + reversed);
    }
}`,
                    output: "Reversed Number: 54321"
                },
                {
                    question: "Write a Java program to round a float number to specified decimals",
                    code: `<span class="keyword">import</span> java.math.BigDecimal;
<span class="keyword">import</span> java.math.RoundingMode;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RoundDecimal</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> num = 1.234567;
        <span class="keyword">int</span> places = 2;
        <span class="type">BigDecimal</span> bd = <span class="keyword">new</span> <span class="type">BigDecimal</span>(<span class="type">Double</span>.toString(num));
        bd = bd.setScale(places, <span class="type">RoundingMode</span>.HALF_UP);
        <span class="type">System</span>.out.println(<span class="string">"Rounded value: "</span> + bd.doubleValue());
    }
}`,
                    output: "Rounded value: 1.23"
                },
                {
                    question: "Write a Java program to test if a double number is an integer",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IsInteger</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> n1 = 5.0;
        <span class="keyword">double</span> n2 = 5.5;
        <span class="type">System</span>.out.println(n1 + <span class="string">" is an integer: "</span> + isInt(n1));
        <span class="type">System</span>.out.println(n2 + <span class="string">" is an integer: "</span> + isInt(n2));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isInt(<span class="keyword">double</span> n) {
        <span class="keyword">return</span> n == (<span class="keyword">int</span>) n;
    }
}`,
                    output: "5.0 is an integer: true\n5.5 is an integer: false"
                },
                {
                    question: "Write a Java program to round up the result of integer division",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RoundUpDivision</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> dividend = 20;
        <span class="keyword">int</span> divisor = 8;
        
        <span class="comment">// Using integer arithmetic</span>
        <span class="keyword">int</span> result1 = (dividend + divisor - 1) / divisor;
        <span class="type">System</span>.out.println(<span class="string">"Using integer math: "</span> + result1);

        <span class="comment">// Using floating-point math</span>
        <span class="keyword">double</span> result2 = <span class="type">Math</span>.ceil((<span class="keyword">double</span>) dividend / divisor);
        <span class="type">System</span>.out.println(<span class="string">"Using Math.ceil: "</span> + (<span class="keyword">int</span>)result2);
    }
}`,
                    output: "Using integer math: 3\nUsing Math.ceil: 3"
                },
                {
                    question: "Write a Java program to convert Roman number to an integer number",
                    code: `<span class="keyword">import</span> java.util.HashMap;
<span class="keyword">import</span> java.util.Map;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RomanToInteger</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> romanNumeral = <span class="string">"MCMXCIV"</span>;
        <span class="type">System</span>.out.println(<span class="string">"Integer value of "</span> + romanNumeral + <span class="string">" is: "</span> + romanToInt(romanNumeral));
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">int</span> romanToInt(<span class="type">String</span> s) {
        <span class="type">Map</span>&lt;<span class="type">Character</span>, <span class="type">Integer</span>&gt; map = <span class="keyword">new</span> <span class="type">HashMap</span>&lt;&gt;();
        map.put(<span class="string">'I'</span>, 1);
        map.put(<span class="string">'V'</span>, 5);
        map.put(<span class="string">'X'</span>, 10);
        map.put(<span class="string">'L'</span>, 50);
        map.put(<span class="string">'C'</span>, 100);
        map.put(<span class="string">'D'</span>, 500);
        map.put(<span class="string">'M'</span>, 1000);

        <span class="keyword">int</span> result = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < s.length(); i++) {
            <span class="keyword">if</span> (i > 0 && map.get(s.charAt(i)) > map.get(s.charAt(i - 1))) {
                result += map.get(s.charAt(i)) - 2 * map.get(s.charAt(i - 1));
            } <span class="keyword">else</span> {
                result += map.get(s.charAt(i));
            }
        }
        <span class="keyword">return</span> result;
    }
}`,
                    output: "Integer value of MCMXCIV is: 1994"
                },
                {
                    question: "Write a Java program to convert a float value to absolute value",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AbsoluteValueFloat</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">float</span> number = -45.5f;
        <span class="keyword">float</span> absValue = <span class="type">Math</span>.abs(number);
        <span class="type">System</span>.out.println(<span class="string">"Original value: "</span> + number);
        <span class="type">System</span>.out.println(<span class="string">"Absolute value: "</span> + absValue);
    }
}`,
                    output: "Original value: -45.5\nAbsolute value: 45.5"
                },
                {
                    question: "Write a Java program to accept a float value of number and return a rounded float value",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RoundFloat</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> input = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a float number: "</span>);
        <span class="keyword">float</span> num = input.nextFloat();
        
        <span class="comment">// Math.round(float) returns an int. We cast it back to float.</span>
        <span class="keyword">float</span> roundedValue = <span class="type">Math</span>.round(num);
        
        <span class="type">System</span>.out.println(<span class="string">"Original: "</span> + num);
        <span class="type">System</span>.out.println(<span class="string">"Rounded: "</span> + roundedValue);
    }
}`,
                    output: "Enter a float number: 23.56\nOriginal: 23.56\nRounded: 24.0"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (bpcData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                bpcData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) {
                        // Remove active class from all items
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        
                        // Add active class to clicked item
                        questionItem.classList.add('active');

                        const index = questionItem.dataset.index;
                        const data = bpcData[index];

                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('data-conversion-page')) {
            const dcData = [
                {
                    question: "How to convert String to int",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToInt</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"25"</span>;
        <span class="keyword">int</span> number = <span class="type">Integer</span>.parseInt(str);
        <span class="type">System</span>.out.println(<span class="string">"The number is: "</span> + number);
    }
}`,
                    output: "The number is: 25"
                },
                {
                    question: "How to convert int to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IntToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> number = 25;
        <span class="type">String</span> str = <span class="type">String</span>.valueOf(number);
        <span class="type">System</span>.out.println(<span class="string">"The string is: "</span> + str);
    }
}`,
                    output: "The string is: 25"
                },
                {
                    question: "How to convert String to long",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToLong</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"9999999999"</span>;
        <span class="keyword">long</span> number = <span class="type">Long</span>.parseLong(str);
        <span class="type">System</span>.out.println(<span class="string">"The number is: "</span> + number);
    }
}`,
                    output: "The number is: 9999999999"
                },
                {
                    question: "How to convert long to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LongToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">long</span> number = 9999999999L;
        <span class="type">String</span> str = <span class="type">Long</span>.toString(number);
        <span class="type">System</span>.out.println(<span class="string">"The string is: "</span> + str);
    }
}`,
                    output: "The string is: 9999999999"
                },
                {
                    question: "How to convert String to float",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToFloat</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"23.5"</span>;
        <span class="keyword">float</span> number = <span class="type">Float</span>.parseFloat(str);
        <span class="type">System</span>.out.println(<span class="string">"The number is: "</span> + number);
    }
}`,
                    output: "The number is: 23.5"
                },
                {
                    question: "How to convert float to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FloatToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">float</span> number = 23.5f;
        <span class="type">String</span> str = <span class="type">String</span>.valueOf(number);
        <span class="type">System</span>.out.println(<span class="string">"The string is: "</span> + str);
    }
}`,
                    output: "The string is: 23.5"
                },
                {
                    question: "How to convert String to double",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToDouble</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"123.456"</span>;
        <span class="keyword">double</span> number = <span class="type">Double</span>.parseDouble(str);
        <span class="type">System</span>.out.println(<span class="string">"The number is: "</span> + number);
    }
}`,
                    output: "The number is: 123.456"
                },
                {
                    question: "How to convert double to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DoubleToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> number = 123.456;
        <span class="type">String</span> str = <span class="type">Double</span>.toString(number);
        <span class="type">System</span>.out.println(<span class="string">"The string is: "</span> + str);
    }
}`,
                    output: "The string is: 123.456"
                },
                {
                    question: "How to convert String to Date",
                    code: `<span class="keyword">import</span> java.text.SimpleDateFormat;
<span class="keyword">import</span> java.util.Date;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToDate</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">Exception</span> {
        <span class="type">String</span> sDate = <span class="string">"31/12/1998"</span>;
        <span class="type">Date</span> date = <span class="keyword">new</span> <span class="type">SimpleDateFormat</span>(<span class="string">"dd/MM/yyyy"</span>).parse(sDate);
        <span class="type">System</span>.out.println(<span class="string">"Date object: "</span> + date);
    }
}`,
                    output: "Date object: Thu Dec 31 00:00:00 GMT 1998"
                },
                {
                    question: "How to convert Date to String",
                    code: `<span class="keyword">import</span> java.text.SimpleDateFormat;
<span class="keyword">import</span> java.util.Date;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DateToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Date</span> date = <span class="keyword">new</span> <span class="type">Date</span>();
        <span class="type">SimpleDateFormat</span> formatter = <span class="keyword">new</span> <span class="type">SimpleDateFormat</span>(<span class="string">"MM/dd/yyyy"</span>);
        <span class="type">String</span> strDate = formatter.format(date);
        <span class="type">System</span>.out.println(<span class="string">"Date as String: "</span> + strDate);
    }
}`,
                    output: "Date as String: 05/21/2024"
                },
                {
                    question: "How to convert String to char",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToChar</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"hello"</span>;
        <span class="keyword">char</span> c = str.charAt(0); <span class="comment">// Gets the first character</span>
        <span class="type">System</span>.out.println(<span class="string">"First character is: "</span> + c);
    }
}`,
                    output: "First character is: h"
                },
                {
                    question: "How to convert char to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CharToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">char</span> c = <span class="string">'J'</span>;
        <span class="type">String</span> str = <span class="type">String</span>.valueOf(c);
        <span class="type">System</span>.out.println(<span class="string">"String is: "</span> + str);
    }
}`,
                    output: "String is: J"
                },
                {
                    question: "How to convert String to Object",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToObject</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Hello"</span>;
        <span class="type">Object</span> obj = str; <span class="comment">// Implicit conversion (upcasting)</span>
        <span class="type">System</span>.out.println(<span class="string">"Object: "</span> + obj);
    }
}`,
                    output: "Object: Hello"
                },
                {
                    question: "How to convert Object to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ObjectToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Object</span> obj = <span class="string">"World"</span>;
        <span class="type">String</span> str = obj.toString();
        <span class="type">System</span>.out.println(<span class="string">"String: "</span> + str);
    }
}`,
                    output: "String: World"
                },
                {
                    question: "How to convert int to long",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IntToLong</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> i = 200;
        <span class="keyword">long</span> l = i; <span class="comment">// Widening conversion, no explicit cast needed</span>
        <span class="type">System</span>.out.println(<span class="string">"Long value: "</span> + l);
    }
}`,
                    output: "Long value: 200"
                },
                {
                    question: "How to convert long to int",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LongToInt</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">long</span> l = 500L;
        <span class="keyword">int</span> i = (<span class="keyword">int</span>) l; <span class="comment">// Explicit cast (narrowing)</span>
        <span class="type">System</span>.out.println(<span class="string">"Int value: "</span> + i);
    }
}`,
                    output: "Int value: 500"
                },
                {
                    question: "How to convert int to double",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IntToDouble</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> i = 150;
        <span class="keyword">double</span> d = i; <span class="comment">// Implicit cast (widening)</span>
        <span class="type">System</span>.out.println(<span class="string">"Double value: "</span> + d);
    }
}`,
                    output: "Double value: 150.0"
                },
                {
                    question: "How to convert double to int",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DoubleToInt</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">double</span> d = 99.99;
        <span class="keyword">int</span> i = (<span class="keyword">int</span>) d; <span class="comment">// Explicit cast, decimal part is truncated</span>
        <span class="type">System</span>.out.println(<span class="string">"Int value: "</span> + i);
    }
}`,
                    output: "Int value: 99"
                },
                {
                    question: "How to convert char to int",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CharToInt</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">char</span> c = <span class="string">'A'</span>;
        <span class="keyword">int</span> asciiValue = c;
        <span class="type">System</span>.out.println(<span class="string">"ASCII value of 'A' is: "</span> + asciiValue);
    }
}`,
                    output: "ASCII value of 'A' is: 65"
                },
                {
                    question: "How to convert int to char",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IntToChar</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> asciiValue = 66;
        <span class="keyword">char</span> c = (<span class="keyword">char</span>) asciiValue;
        <span class="type">System</span>.out.println(<span class="string">"Character for ASCII 66 is: "</span> + c);
    }
}`,
                    output: "Character for ASCII 66 is: B"
                },
                {
                    question: "How to convert String to boolean",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToBoolean</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> strTrue = <span class="string">"true"</span>;
        <span class="keyword">boolean</span> bTrue = <span class="type">Boolean</span>.parseBoolean(strTrue);
        <span class="type">System</span>.out.println(<span class="string">"Boolean value is: "</span> + bTrue);
    }
}`,
                    output: "Boolean value is: true"
                },
                {
                    question: "How to convert boolean to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BooleanToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">boolean</span> bFalse = <span class="keyword">false</span>;
        <span class="type">String</span> strFalse = <span class="type">String</span>.valueOf(bFalse);
        <span class="type">System</span>.out.println(<span class="string">"String value is: "</span> + strFalse);
    }
}`,
                    output: "String value is: false"
                },
                {
                    question: "How to convert Date to Timestamp",
                    code: `<span class="keyword">import</span> java.util.Date;
<span class="keyword">import</span> java.sql.Timestamp;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DateToTimestamp</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Date</span> date = <span class="keyword">new</span> <span class="type">Date</span>();
        <span class="type">Timestamp</span> ts = <span class="keyword">new</span> <span class="type">Timestamp</span>(date.getTime());
        <span class="type">System</span>.out.println(<span class="string">"Timestamp: "</span> + ts);
    }
}`,
                    output: "Timestamp: 2024-05-21 12:30:00.123"
                },
                {
                    question: "How to convert Timestamp to Date",
                    code: `<span class="keyword">import</span> java.util.Date;
<span class="keyword">import</span> java.sql.Timestamp;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TimestampToDate</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Timestamp</span> ts = <span class="keyword">new</span> <span class="type">Timestamp</span>(<span class="type">System</span>.currentTimeMillis());
        <span class="type">Date</span> date = <span class="keyword">new</span> <span class="type">Date</span>(ts.getTime());
        <span class="type">System</span>.out.println(<span class="string">"Date: "</span> + date);
    }
}`,
                    output: "Date: Tue May 21 12:30:00 GMT 2024"
                },
                {
                    question: "How to convert Binary to Decimal",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BinaryToDecimal</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> binaryString = <span class="string">"1010"</span>;
        <span class="keyword">int</span> decimal = <span class="type">Integer</span>.parseInt(binaryString, 2);
        <span class="type">System</span>.out.println(<span class="string">"Decimal of 1010 is: "</span> + decimal);
    }
}`,
                    output: "Decimal of 1010 is: 10"
                },
                {
                    question: "How to convert Decimal to Binary",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DecimalToBinary</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> decimal = 10;
        <span class="type">String</span> binary = <span class="type">Integer</span>.toBinaryString(decimal);
        <span class="type">System</span>.out.println(<span class="string">"Binary of 10 is: "</span> + binary);
    }
}`,
                    output: "Binary of 10 is: 1010"
                },
                {
                    question: "How to convert Hex to Decimal",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HexToDecimal</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> hex = <span class="string">"1A"</span>;
        <span class="keyword">int</span> decimal = <span class="type">Integer</span>.parseInt(hex, 16);
        <span class="type">System</span>.out.println(<span class="string">"Decimal of 1A is: "</span> + decimal);
    }
}`,
                    output: "Decimal of 1A is: 26"
                },
                {
                    question: "How to convert Decimal to Hex",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DecimalToHex</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> decimal = 26;
        <span class="type">String</span> hex = <span class="type">Integer</span>.toHexString(decimal);
        <span class="type">System</span>.out.println(<span class="string">"Hex of 26 is: "</span> + hex);
    }
}`,
                    output: "Hex of 26 is: 1a"
                },
                {
                    question: "How to convert Octal to Decimal",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">OctalToDecimal</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> octal = <span class="string">"32"</span>;
        <span class="keyword">int</span> decimal = <span class="type">Integer</span>.parseInt(octal, 8);
        <span class="type">System</span>.out.println(<span class="string">"Decimal of 32 is: "</span> + decimal);
    }
}`,
                    output: "Decimal of 32 is: 26"
                },
                {
                    question: "How to convert Decimal to Octal",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DecimalToOctal</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> decimal = 26;
        <span class="type">String</span> octal = <span class="type">Integer</span>.toOctalString(decimal);
        <span class="type">System</span>.out.println(<span class="string">"Octal of 26 is: "</span> + octal);
    }
}`,
                    output: "Octal of 26 is: 32"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (dcData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                dcData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) {
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = dcData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('delegation-event-model-page')) {
            const demData = [{
                    question: "Java Program to Display Some Text in the Frame using Labels",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LabelExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Label Example"</span>);
        <span class="type">Label</span> l1 = <span class="keyword">new</span> <span class="type">Label</span>(<span class="string">"First Label."</span>);
        l1.setBounds(50, 100, 100, 30);
        <span class="type">Label</span> l2 = <span class="keyword">new</span> <span class="type">Label</span>(<span class="string">"Second Label."</span>);
        l2.setBounds(50, 150, 100, 30);
        f.add(l1);
        f.add(l2);
        f.setSize(300, 300);
        f.setLayout(<span class="keyword">null</span>);
        f.setVisible(<span class="keyword">true</span>);
    }
}`,
                    output: "A frame window appears with two text labels: 'First Label.' and 'Second Label.' at specified positions."
                },
                {
                    question: "Java Program to Create Text Area and Password Field",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TextComponentExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Text & Password"</span>);
        <span class="type">TextArea</span> area = <span class="keyword">new</span> <span class="type">TextArea</span>(<span class="string">"Welcome to Java."</span>);
        area.setBounds(10, 30, 200, 80);
        <span class="type">Label</span> l = <span class="keyword">new</span> <span class="type">Label</span>(<span class="string">"Password:"</span>);
        l.setBounds(10, 120, 80, 20);
        <span class="type">TextField</span> pass = <span class="keyword">new</span> <span class="type">TextField</span>();
        pass.setEchoChar(<span class="string">'*'</span>);
        pass.setBounds(100, 120, 100, 20);
        f.add(area);
        f.add(l);
        f.add(pass);
        f.setSize(300, 200);
        f.setLayout(<span class="keyword">null</span>);
        f.setVisible(<span class="keyword">true</span>);
    }
}`,
                    output: "A frame appears containing a text area with default text and a password field that masks input with asterisks."
                },
                {
                    question: "Java Program to Create a Button and Display Image in the Frame when Clicked",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ImageButtonExample</span> <span class="keyword">extends</span> <span class="type">Frame</span> <span class="keyword">implements</span> <span class="type">ActionListener</span> {
    <span class="type">Button</span> b;
    <span class="type">Image</span> img;
    <span class="keyword">boolean</span> showImage = <span class="keyword">false</span>;

    <span class="type">ImageButtonExample</span>() {
        b = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Show Image"</span>);
        b.setBounds(100, 50, 100, 30);
        b.addActionListener(<span class="keyword">this</span>);
        add(b);
        
        <span class="type">Toolkit</span> t = <span class="type">Toolkit</span>.getDefaultToolkit();
        img = t.getImage(<span class="string">"my_image.png"</span>); <span class="comment">// Make sure my_image.png is in the same directory</span>

        setSize(300, 300);
        setLayout(<span class="keyword">null</span>);
        setVisible(<span class="keyword">true</span>);
    }

    <span class="keyword">public</span> <span class="keyword">void</span> actionPerformed(<span class="type">ActionEvent</span> e) {
        showImage = <span class="keyword">true</span>;
        repaint();
    }

    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        <span class="keyword">if</span> (showImage) {
            g.drawImage(img, 100, 100, <span class="keyword">this</span>);
        }
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">ImageButtonExample</span>();
    }
}`,
                    output: "A frame with a 'Show Image' button. When clicked, an image (my_image.png) is displayed below the button."
                },
                {
                    question: "Java Program to Create 2 Radio Buttons and Display Selected Button Label",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RadioButtonExample</span> <span class="keyword">extends</span> <span class="type">Frame</span> <span class="keyword">implements</span> <span class="type">ItemListener</span> {
    <span class="type">CheckboxGroup</span> cbg;
    <span class="type">Checkbox</span> cb1, cb2;
    <span class="type">Label</span> l;

    <span class="type">RadioButtonExample</span>() {
        cbg = <span class="keyword">new</span> <span class="type">CheckboxGroup</span>();
        cb1 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Java"</span>, cbg, <span class="keyword">false</span>);
        cb1.setBounds(100, 100, 50, 50);
        cb2 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Python"</span>, cbg, <span class="keyword">false</span>);
        cb2.setBounds(100, 150, 60, 50);
        l = <span class="keyword">new</span> <span class="type">Label</span>(<span class="string">"No language selected"</span>);
        l.setBounds(100, 200, 150, 20);

        cb1.addItemListener(<span class="keyword">this</span>);
        cb2.addItemListener(<span class="keyword">this</span>);

        add(cb1); add(cb2); add(l);
        setSize(400, 400);
        setLayout(<span class="keyword">null</span>);
        setVisible(<span class="keyword">true</span>);
    }

    <span class="keyword">public</span> <span class="keyword">void</span> itemStateChanged(<span class="type">ItemEvent</span> e) {
        l.setText(cbg.getSelectedCheckbox().getLabel() + <span class="string">" is selected"</span>);
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">RadioButtonExample</span>();
    }
}`,
                    output: "A frame with two radio buttons ('Java', 'Python'). When one is selected, a label at the bottom updates to show which language was chosen."
                },
                {
                    question: "Java Program to Handle KeyBoardEvent",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">KeyHandler</span> <span class="keyword">extends</span> <span class="type">Frame</span> <span class="keyword">implements</span> <span class="type">KeyListener</span> {
    <span class="type">Label</span> l;
    <span class="type">TextArea</span> area;
    <span class="type">KeyHandler</span>() {
        l = <span class="keyword">new</span> <span class="type">Label</span>();
        l.setBounds(20, 50, 200, 20);
        area = <span class="keyword">new</span> <span class="type">TextArea</span>();
        area.setBounds(20, 80, 300, 300);
        area.addKeyListener(<span class="keyword">this</span>);
        add(l); add(area);
        setSize(400, 400);
        setLayout(<span class="keyword">null</span>);
        setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">void</span> keyPressed(<span class="type">KeyEvent</span> e) { l.setText(<span class="string">"Key Pressed"</span>); }
    <span class="keyword">public</span> <span class="keyword">void</span> keyReleased(<span class="type">KeyEvent</span> e) { l.setText(<span class="string">"Key Released"</span>); }
    <span class="keyword">public</span> <span class="keyword">void</span> keyTyped(<span class="type">KeyEvent</span> e) { l.setText(<span class="string">"Key Typed"</span>); }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">KeyHandler</span>();
    }
}`,
                    output: "A frame with a text area. As you type, press, and release keys in the text area, a label at the top updates to show the event ('Key Pressed', 'Key Released', 'Key Typed')."
                },
                {
                    question: "Java Program to Handle MouseEvent",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MouseHandler</span> <span class="keyword">extends</span> <span class="type">Frame</span> <span class="keyword">implements</span> <span class="type">MouseListener</span> {
    <span class="type">Label</span> l;
    <span class="type">MouseHandler</span>() {
        addMouseListener(<span class="keyword">this</span>);
        l = <span class="keyword">new</span> <span class="type">Label</span>();
        l.setBounds(20, 50, 100, 20);
        add(l);
        setSize(300, 300);
        setLayout(<span class="keyword">null</span>);
        setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">void</span> mouseClicked(<span class="type">MouseEvent</span> e) { l.setText(<span class="string">"Mouse Clicked"</span>); }
    <span class="keyword">public</span> <span class="keyword">void</span> mouseEntered(<span class="type">MouseEvent</span> e) { l.setText(<span class="string">"Mouse Entered"</span>); }
    <span class="keyword">public</span> <span class="keyword">void</span> mouseExited(<span class="type">MouseEvent</span> e) { l.setText(<span class="string">"Mouse Exited"</span>); }
    <span class="keyword">public</span> <span class="keyword">void</span> mousePressed(<span class="type">MouseEvent</span> e) { l.setText(<span class="string">"Mouse Pressed"</span>); }
    <span class="keyword">public</span> <span class="keyword">void</span> mouseReleased(<span class="type">MouseEvent</span> e) { l.setText(<span class="string">"Mouse Released"</span>); }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">MouseHandler</span>();
    }
}`,
                    output: "A frame appears. As you move the mouse in and out of the frame, and click within it, a label updates to show the corresponding mouse event."
                },
                {
                    question: "Java Program to Get and Set State and Get Label of a Check Box",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CheckboxStateExample</span> {
    <span class="type">CheckboxStateExample</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Checkbox Example"</span>);
        <span class="type">Checkbox</span> cb = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"C++"</span>);
        cb.setBounds(100, 100, 50, 50);
        f.add(cb);

        <span class="comment">// Get and print initial state and label</span>
        <span class="type">System</span>.out.println(<span class="string">"Initial Label: "</span> + cb.getLabel());
        <span class="type">System</span>.out.println(<span class="string">"Initial State: "</span> + cb.getState());

        <span class="comment">// Set new state and label</span>
        cb.setLabel(<span class="string">"Java"</span>);
        cb.setState(<span class="keyword">true</span>);

        <span class="comment">// Get and print new state and label</span>
        <span class="type">System</span>.out.println(<span class="string">"New Label: "</span> + cb.getLabel());
        <span class="type">System</span>.out.println(<span class="string">"New State: "</span> + cb.getState());

        f.setSize(400, 400);
        f.setLayout(<span class="keyword">null</span>);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span> args[]) {
        <span class="keyword">new</span> <span class="type">CheckboxStateExample</span>();
    }
}`,
                    output: "Initial Label: C++\nInitial State: false\nNew Label: Java\nNew State: true\n(A frame also appears showing a checked checkbox with the label 'Java'.)"
                },
                {
                    question: "Java Program to Create Check Boxes and Radio Buttons",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ControlsExample</span> {
    <span class="type">ControlsExample</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Controls"</span>);
        <span class="comment">// Checkboxes</span>
        <span class="type">Checkbox</span> cb1 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Bold"</span>);
        cb1.setBounds(100, 100, 50, 50);
        <span class="type">Checkbox</span> cb2 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Italic"</span>, <span class="keyword">true</span>);
        cb2.setBounds(100, 150, 50, 50);
        f.add(cb1); f.add(cb2);

        <span class="comment">// Radio Buttons</span>
        <span class="type">CheckboxGroup</span> cbg = <span class="keyword">new</span> <span class="type">CheckboxGroup</span>();
        <span class="type">Checkbox</span> radio1 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Male"</span>, cbg, <span class="keyword">false</span>);
        radio1.setBounds(200, 100, 50, 50);
        <span class="type">Checkbox</span> radio2 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Female"</span>, cbg, <span class="keyword">true</span>);
        radio2.setBounds(200, 150, 60, 50);
        f.add(radio1); f.add(radio2);

        f.setSize(400, 400);
        f.setLayout(<span class="keyword">null</span>);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span> args[]) {
        <span class="keyword">new</span> <span class="type">ControlsExample</span>();
    }
}`,
                    output: "A frame appears showing two checkboxes ('Bold', 'Italic') and two radio buttons ('Male', 'Female'). 'Italic' and 'Female' are selected by default."
                },
                {
                    question: "Java Program to Create and Switch between Frames using Buttons",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FrameSwitcher</span> {
    <span class="keyword">static</span> <span class="type">Frame</span> frame1, frame2;
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        frame1 = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Frame 1"</span>);
        <span class="type">Button</span> b1 = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Go to Frame 2"</span>);
        b1.addActionListener(e -> { frame1.setVisible(<span class="keyword">false</span>); frame2.setVisible(<span class="keyword">true</span>); });
        frame1.add(b1);
        frame1.setSize(300, 200);
        frame1.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        frame1.setVisible(<span class="keyword">true</span>);

        frame2 = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Frame 2"</span>);
        <span class="type">Button</span> b2 = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Go to Frame 1"</span>);
        b2.addActionListener(e -> { frame2.setVisible(<span class="keyword">false</span>); frame1.setVisible(<span class="keyword">true</span>); });
        frame2.add(b2);
        frame2.setSize(300, 200);
        frame2.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
    }
}`,
                    output: "Initially, 'Frame 1' is visible with a button. Clicking it hides 'Frame 1' and shows 'Frame 2'. Clicking the button on 'Frame 2' switches back to 'Frame 1'."
                },
                {
                    question: "Java Program to Create and Set Border to Push Buttons",
                    code: `<span class="comment">// Note: AWT buttons do not have a simple border property.</span>
<span class="comment">// This example uses a Panel to simulate a border.</span>
<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ButtonBorderExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Button Border"</span>);
        <span class="type">Button</span> b = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Click Me"</span>);
        
        <span class="type">Panel</span> p = <span class="keyword">new</span> <span class="type">Panel</span>();
        p.setBounds(95, 95, 110, 40);
        p.setBackground(<span class="type">Color</span>.black); <span class="comment">// This will be the border color</span>
        
        b.setBounds(5, 5, 100, 30); <span class="comment">// Position button inside the panel</span>
        p.setLayout(<span class="keyword">null</span>);
        p.add(b);

        f.add(p);
        f.setSize(300, 200);
        f.setLayout(<span class="keyword">null</span>);
        f.setVisible(<span class="keyword">true</span>);
    }
}`,
                    output: "A frame appears with a button. The button is placed inside a slightly larger black panel, creating the visual effect of a 5-pixel black border around the button."
                },
                {
                    question: "Java Program to Create a List Box to Select Multiple Items and Display it in the Frame",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ListBoxExample</span> {
    <span class="type">ListBoxExample</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>();
        <span class="keyword">final</span> <span class="type">Label</span> label = <span class="keyword">new</span> <span class="type">Label</span>();
        label.setAlignment(<span class="type">Label</span>.CENTER);
        label.setSize(500, 100);
        <span class="type">Button</span> b = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Show"</span>);
        b.setBounds(200, 150, 80, 30);
        <span class="keyword">final</span> <span class="type">List</span> l1 = <span class="keyword">new</span> <span class="type">List</span>(4, <span class="keyword">true</span>); <span class="comment">// Allow multiple selections</span>
        l1.setBounds(100, 100, 70, 70);
        l1.add(<span class="string">"C"</span>); l1.add(<span class="string">"C++"</span>); l1.add(<span class="string">"Java"</span>); l1.add(<span class="string">"PHP"</span>);
        f.add(l1); f.add(label); f.add(b);
        f.setSize(450, 300); f.setLayout(<span class="keyword">null</span>); f.setVisible(<span class="keyword">true</span>);
        b.addActionListener(<span class="keyword">new</span> <span class="type">ActionListener</span>() {
            <span class="keyword">public</span> <span class="keyword">void</span> actionPerformed(<span class="type">ActionEvent</span> e) {
                <span class="type">String</span> data = <span class="string">"Selected: "</span>;
                <span class="keyword">for</span>(<span class="type">String</span> item : l1.getSelectedItems()) {
                    data += item + <span class="string">" "</span>;
                }
                label.setText(data);
            }
        });
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span> args[]) {
        <span class="keyword">new</span> <span class="type">ListBoxExample</span>();
    }
}`,
                    output: "A frame with a multi-select list and a 'Show' button. When the button is clicked, a label displays all the items selected from the list."
                },
                {
                    question: "Java Program to Display a Message in a New Frame",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">NewFrameMessage</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Frame</span> mainFrame = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Main Frame"</span>);
        <span class="type">Button</span> b = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Open Message"</span>);
        b.addActionListener(e -> {
            <span class="type">Frame</span> msgFrame = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Message"</span>);
            <span class="type">Label</span> msgLabel = <span class="keyword">new</span> <span class="type">Label</span>(<span class="string">"This is a message in a new frame!"</span>);
            msgFrame.add(msgLabel);
            msgFrame.setSize(300, 100);
            msgFrame.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
            msgFrame.setVisible(<span class="keyword">true</span>);
        });
        mainFrame.add(b);
        mainFrame.setSize(300, 200);
        mainFrame.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        mainFrame.setVisible(<span class="keyword">true</span>);
    }
}`,
                    output: "A main frame appears with a button. Clicking the button opens a second, smaller frame that contains a text message."
                },
                {
                    question: "Java Program to Close the Frame using WindowAdapter Class",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CloseFrameAdapter</span> <span class="keyword">extends</span> <span class="type">Frame</span> {
    <span class="type">CloseFrameAdapter</span>() {
        addWindowListener(<span class="keyword">new</span> <span class="type">WindowAdapter</span>() {
            <span class="keyword">public</span> <span class="keyword">void</span> windowClosing(<span class="type">WindowEvent</span> e) {
                <span class="type">System</span>.exit(0);
            }
        });
        setSize(400, 400);
        setLayout(<span class="keyword">null</span>);
        setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">CloseFrameAdapter</span>();
    }
}`,
                    output: "A frame appears. Clicking the close (X) button on the frame window will terminate the program and close the window."
                },
                {
                    question: "Java Program to Check Which Fonts are Available in a Local System",
                    code: `<span class="keyword">import</span> java.awt.GraphicsEnvironment;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FontChecker</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> fonts[] = <span class="type">GraphicsEnvironment</span>.getLocalGraphicsEnvironment().getAvailableFontFamilyNames();
        <span class="type">System</span>.out.println(<span class="string">"Available Fonts:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < fonts.length; i++) {
            <span class="type">System</span>.out.println(fonts[i]);
        }
    }
}`,
                    output: "Available Fonts:\nArial\nCalibri\nCourier New\n... (and a long list of other fonts installed on the system)"
                },
                {
                    question: "Java Program to Display Text in Different Fonts",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DifferentFonts</span> <span class="keyword">extends</span> <span class="type">Frame</span> {
    <span class="type">DifferentFonts</span>() {
        setSize(400, 300);
        setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        <span class="type">Font</span> f1 = <span class="keyword">new</span> <span class="type">Font</span>(<span class="string">"Arial"</span>, <span class="type">Font</span>.PLAIN, 20);
        g.setFont(f1);
        g.drawString(<span class="string">"This is Arial."</span>, 50, 70);

        <span class="type">Font</span> f2 = <span class="keyword">new</span> <span class="type">Font</span>(<span class="string">"Courier"</span>, <span class="type">Font</span>.BOLD, 22);
        g.setFont(f2);
        g.drawString(<span class="string">"This is Courier Bold."</span>, 50, 120);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">DifferentFonts</span>();
    }
}`,
                    output: "A frame appears displaying two lines of text, each rendered in a different font (Arial and Courier)."
                },
                {
                    question: "Java Program to Change Frame Background Color as Cyan",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CyanBackgroundFrame</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Cyan Frame"</span>);
        f.setBackground(<span class="type">Color</span>.CYAN);
        f.setSize(300, 200);
        f.setVisible(<span class="keyword">true</span>);
    }
}`,
                    output: "A frame window appears with its background color set to cyan."
                },
                {
                    question: "Java Program to Change the Applet Background Colour when Button Clicked",
                    code: `<span class="keyword">import</span> java.applet.Applet;
<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ChangeAppletBG</span> <span class="keyword">extends</span> <span class="type">Applet</span> <span class="keyword">implements</span> <span class="type">ActionListener</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> init() {
        <span class="type">Button</span> b = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Change Color"</span>);
        add(b);
        b.addActionListener(<span class="keyword">this</span>);
    }
    <span class="keyword">public</span> <span class="keyword">void</span> actionPerformed(<span class="type">ActionEvent</span> e) {
        setBackground(<span class="type">Color</span>.RED);
    }
}`,
                    output: "An applet with a button. Clicking the 'Change Color' button turns the applet's background red."
                },
                {
                    question: "Java Program to Display Several Dots on the Screen Continuously",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.applet.Applet;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RandomDots</span> <span class="keyword">extends</span> <span class="type">Applet</span> <span class="keyword">implements</span> <span class="type">Runnable</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> start() {
        <span class="keyword">new</span> <span class="type">Thread</span>(<span class="keyword">this</span>).start();
    }
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="keyword">while</span>(<span class="keyword">true</span>) {
            repaint();
            <span class="keyword">try</span> { <span class="type">Thread</span>.sleep(100); } <span class="keyword">catch</span>(<span class="type">Exception</span> e) {}
        }
    }
    <span class="keyword">public</span> <span class="keyword">void</span> paint(<span class="type">Graphics</span> g) {
        <span class="keyword">int</span> x = (<span class="keyword">int</span>)(<span class="type">Math</span>.random() * getWidth());
        <span class="keyword">int</span> y = (<span class="keyword">int</span>)(<span class="type">Math</span>.random() * getHeight());
        g.fillOval(x, y, 5, 5); <span class="comment">// Draw a small dot</span>
    }
}`,
                    output: "The applet window continuously fills with small, randomly placed dots."
                },
                {
                    question: "Java Program to Validate the TextField for only entering numbers using KeyListener",
                    code: `<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">NumberValidator</span> <span class="keyword">extends</span> <span class="type">Frame</span> {
    <span class="type">NumberValidator</span>() {
        <span class="type">TextField</span> tf = <span class="keyword">new</span> <span class="type">TextField</span>();
        tf.setBounds(60, 50, 170, 20);
        tf.addKeyListener(<span class="keyword">new</span> <span class="type">KeyAdapter</span>() {
            <span class="keyword">public</span> <span class="keyword">void</span> keyTyped(<span class="type">KeyEvent</span> e) {
                <span class="keyword">char</span> c = e.getKeyChar();
                <span class="keyword">if</span> (!<span class="type">Character</span>.isDigit(c)) {
                    e.consume(); <span class="comment">// Ignore the event</span>
                }
            }
        });
        add(tf);
        setSize(300, 150);
        setLayout(<span class="keyword">null</span>);
        setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">NumberValidator</span>();
    }
}`,
                    output: "A frame with a text field appears. You can only type numeric digits (0-9) into the field; other characters are ignored."
                },
                {
                    question: "Java Program to Validate the TextField for only entering email id using KeyAdapter",
                    code: `<span class="comment">// Note: Real-time email validation is complex. This is a simplified check.</span>
<span class="keyword">import</span> java.awt.*;
<span class="keyword">import</span> java.awt.event.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">EmailValidator</span> <span class="keyword">extends</span> <span class="type">Frame</span> {
    <span class="type">EmailValidator</span>() {
        <span class="type">TextField</span> tf = <span class="keyword">new</span> <span class="type">TextField</span>();
        tf.setBounds(60, 50, 200, 20);
        <span class="keyword">final</span> <span class="type">Label</span> label = <span class="keyword">new</span> <span class="type">Label</span>();
        label.setBounds(60, 80, 200, 20);
        tf.addKeyListener(<span class="keyword">new</span> <span class="type">KeyAdapter</span>() {
            <span class="keyword">public</span> <span class="keyword">void</span> keyReleased(<span class="type">KeyEvent</span> e) {
                <span class="type">String</span> email = tf.getText();
                <span class="comment">// Simple regex: must contain '@' and '.'</span>
                <span class="keyword">if</span> (email.matches(<span class="string">".*@.*\\..*"</span>)) {
                    label.setText(<span class="string">"Format looks OK"</span>);
                    label.setForeground(<span class="type">Color</span>.GREEN);
                } <span class="keyword">else</span> {
                    label.setText(<span class="string">"Invalid email format"</span>);
                    label.setForeground(<span class="type">Color</span>.RED);
                }
            }
        });
        add(tf); add(label);
        setSize(350, 200);
        setLayout(<span class="keyword">null</span>);
        setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">EmailValidator</span>();
    }
}`,
                    output: "A frame with a text field. As you type, a label below it provides real-time feedback, turning green if the text contains '@' and '.' and red otherwise."
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (demData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                demData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });
                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) {
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active'); 
                        const index = questionItem.dataset.index;
                        const data = demData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            } 
        } else if (body.classList.contains('exception-handling-page')) {
            const ehData = [
                {
                    question: "Write a Java program that throws an exception and catch it using a try-catch block.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BasicTryCatch</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            <span class="keyword">int</span> result = 10 / 0;
            <span class="type">System</span>.out.println(<span class="string">"This will not be printed."</span>);
        } <span class="keyword">catch</span> (<span class="type">ArithmeticException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Caught an exception: "</span> + e.getMessage());
        }
        <span class="type">System</span>.out.println(<span class="string">"Program continues after the catch block."</span>);
    }
}`,
                    output: "Caught an exception: / by zero\nProgram continues after the catch block."
                },
                {
                    question: "Write a Java program to create a method that takes an integer as a parameter and throws an exception if the number is odd.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ThrowOddException</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> checkNumber(<span class="keyword">int</span> num) {
        <span class="keyword">if</span> (num % 2 != 0) {
            <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">IllegalArgumentException</span>(<span class="string">"Number must be even."</span>);
        }
        <span class="type">System</span>.out.println(num + <span class="string">" is even."</span>);
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            checkNumber(10); <span class="comment">// This will pass</span>
            checkNumber(7);  <span class="comment">// This will throw an exception</span>
        } <span class="keyword">catch</span> (<span class="type">IllegalArgumentException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Error: "</span> + e.getMessage());
        }
    }
}`,
                    output: "10 is even.\nError: Number must be even."
                },
                {
                    question: "Write a Java program to create a method that reads a file and throws an exception if the file is not found.",
                    code: `<span class="keyword">import</span> java.io.File;
<span class="keyword">import</span> java.io.FileNotFoundException;
<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FileNotFound</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> readFile(<span class="type">String</span> fileName) <span class="keyword">throws</span> <span class="type">FileNotFoundException</span> {
        <span class="type">File</span> file = <span class="keyword">new</span> <span class="type">File</span>(fileName);
        <span class="type">Scanner</span> scanner = <span class="keyword">new</span> <span class="type">Scanner</span>(file);
        <span class="type">System</span>.out.println(<span class="string">"File found and opened."</span>);
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            readFile(<span class="string">"non_existent_file.txt"</span>);
        } <span class="keyword">catch</span> (<span class="type">FileNotFoundException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Caught Exception: File not found!"</span>);
        }
    }
}`,
                    output: "Caught Exception: File not found!"
                },
                {
                    question: "Write a Java program that reads a list of numbers from a file and throws an exception if any of the numbers are positive.",
                    code: `<span class="comment">// Assume a file named 'numbers.txt' with content: -10 -20 5 -30</span>
<span class="keyword">import</span> java.io.*;

<span class="keyword">class</span> <span class="type">PositiveNumberException</span> <span class="keyword">extends</span> <span class="type">Exception</span> {
    <span class="type">PositiveNumberException</span>(<span class="type">String</span> message) { <span class="keyword">super</span>(message); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CheckPositiveNumbers</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (BufferedReader br = <span class="keyword">new</span> <span class="type">BufferedReader</span>(<span class="keyword">new</span> <span class="type">FileReader</span>(<span class="string">"numbers.txt"</span>))) {
            <span class="type">String</span>[] numbers = br.readLine().split(<span class="string">" "</span>);
            <span class="keyword">for</span> (<span class="type">String</span> s : numbers) {
                <span class="keyword">if</span> (<span class="type">Integer</span>.parseInt(s) > 0) {
                    <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">PositiveNumberException</span>(<span class="string">"Positive number found: "</span> + s);
                }
            }
            <span class="type">System</span>.out.println(<span class="string">"No positive numbers found."</span>);
        } <span class="keyword">catch</span> (<span class="type">IOException</span> | <span class="type">PositiveNumberException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Error: "</span> + e.getMessage());
        }
    }
}`,
                    output: "Error: Positive number found: 5"
                },
                {
                    question: "Write a Java program that reads a file and throws an exception if the file is empty.",
                    code: `<span class="comment">// Assume an empty file named 'empty.txt' exists.</span>
<span class="keyword">import</span> java.io.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CheckEmptyFile</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            <span class="type">File</span> file = <span class="keyword">new</span> <span class="type">File</span>(<span class="string">"empty.txt"</span>);
            <span class="keyword">if</span> (file.length() == 0) {
                <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">IOException</span>(<span class="string">"File is empty."</span>);
            }
        } <span class="keyword">catch</span> (<span class="type">IOException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Error: "</span> + e.getMessage());
        }
    }
}`,
                    output: "Error: File is empty."
                },
                {
                    question: "Write a Java program that reads a list of integers from the user and throws an exception if any numbers are duplicates.",
                    code: `<span class="keyword">import</span> java.util.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DuplicateNumberCheck</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Set</span>&lt;<span class="type">Integer</span>&gt; uniqueNumbers = <span class="keyword">new</span> <span class="type">HashSet</span>&lt;&gt;();
        <span class="keyword">int</span>[] input = {10, 20, 30, 20, 40};
        <span class="keyword">try</span> {
            <span class="keyword">for</span> (<span class="keyword">int</span> num : input) {
                <span class="keyword">if</span> (!uniqueNumbers.add(num)) {
                    <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">IllegalArgumentException</span>(<span class="string">"Duplicate found: "</span> + num);
                }
            }
            <span class="type">System</span>.out.println(<span class="string">"No duplicates found."</span>);
        } <span class="keyword">catch</span> (<span class="type">IllegalArgumentException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Error: "</span> + e.getMessage());
        }
    }
}`,
                    output: "Error: Duplicate found: 20"
                },
                {
                    question: "Write a Java program to create a method that takes a string as input and throws an exception if the string does not contain vowels.",
                    code: `<span class="keyword">class</span> <span class="type">NoVowelsException</span> <span class="keyword">extends</span> <span class="type">Exception</span> {
    <span class="type">NoVowelsException</span>(<span class="type">String</span> s) { <span class="keyword">super</span>(s); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VowelCheck</span> {
    <span class="keyword">static</span> <span class="keyword">void</span> checkVowels(<span class="type">String</span> input) <span class="keyword">throws</span> <span class="type">NoVowelsException</span> {
        <span class="keyword">if</span> (!input.toLowerCase().matches(<span class="string">".*[aeiou].*"</span>)) {
            <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">NoVowelsException</span>(<span class="string">"String does not contain any vowels."</span>);
        }
        <span class="type">System</span>.out.println(<span class="string">"String contains vowels."</span>);
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            checkVowels(<span class="string">"rhythm"</span>);
        } <span class="keyword">catch</span> (<span class="type">NoVowelsException</span> e) {
            <span class="type">System</span>.out.println(e.getMessage());
        }
    }
}`,
                    output: "String does not contain any vowels."
                },
                {
                    question: "Write a Java program to connect the Java API to Database, if connection not successful then throw an exception.",
                    code: `<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DatabaseConnect</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            <span class="comment">// Using an invalid URL to force an exception</span>
            <span class="type">Connection</span> con = <span class="type">DriverManager</span>.getConnection(<span class="string">"jdbc:mysql://localhost:3306/nonexistentdb"</span>, <span class="string">"user"</span>, <span class="string">"pass"</span>);
        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Database connection failed: "</span> + e.getMessage());
        }
    }
}`,
                    output: "Database connection failed: Unknown database 'nonexistentdb'"
                },
                {
                    question: "Write a Java program to manage the driver with path, username and password, if not successful then throw an exception.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DriverLoad</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            <span class="comment">// Trying to load a driver that doesn't exist</span>
            <span class="type">Class</span>.forName(<span class="string">"com.fake.driver.MyDriver"</span>);
        } <span class="keyword">catch</span> (<span class="type">ClassNotFoundException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Failed to load driver: "</span> + e.getMessage());
        }
    }
}`,
                    output: "Failed to load driver: com.fake.driver.MyDriver"
                },
                {
                    question: "Write a Java program to throw the SQL Query, insert, delete, update, if not successful then throw an exception.",
                    code: `<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SqlQueryException</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="comment">// Assuming 'con' is a valid Connection object</span>
        <span class="keyword">try</span> (<span class="type">Statement</span> stmt = con.createStatement()) {
            <span class="comment">// This query is syntactically incorrect</span>
            stmt.executeUpdate(<span class="string">"INSERTZ INTO users (name) VALUES ('test')"</span>);
        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"SQL Error: "</span> + e.getMessage());
        }
    }
}`,
                    output: "SQL Error: You have an error in your SQL syntax..."
                },
                {
                    question: "Write a Java program to show an example of throws Keyword.",
                    code: `<span class="keyword">import</span> java.io.IOException;

<span class="keyword">class</span> <span class="type">ThrowsExample</span> {
    <span class="keyword">void</span> myMethod(<span class="keyword">int</span> num) <span class="keyword">throws</span> <span class="type">IOException</span>, <span class="type">ClassNotFoundException</span> {
        <span class="keyword">if</span> (num == 1) <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">IOException</span>(<span class="string">"IOException Occurred"</span>);
        <span class="keyword">else</span> <span class="keyword">throw</span> <span class="keyword">new</span> <span class="type">ClassNotFoundException</span>(<span class="string">"ClassNotFoundException"</span>);
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestThrows</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span> args[]) {
        <span class="type">ThrowsExample</span> obj = <span class="keyword">new</span> <span class="type">ThrowsExample</span>();
        <span class="keyword">try</span> {
            obj.myMethod(1);
        } <span class="keyword">catch</span> (<span class="type">Exception</span> ex) {
            <span class="type">System</span>.out.println(ex);
        }
    }
}`,
                    output: "java.io.IOException: IOException Occurred"
                },
                {
                    question: "Write a Java program to show an example of multiple catch.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MultipleCatch</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            <span class="keyword">int</span> a[] = <span class="keyword">new</span> <span class="keyword">int</span>[5];
            a[5] = 30 / 0;
        } <span class="keyword">catch</span> (<span class="type">ArithmeticException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Arithmetic Exception occurs"</span>);
        } <span class="keyword">catch</span> (<span class="type">ArrayIndexOutOfBoundsException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"ArrayIndexOutOfBounds Exception occurs"</span>);
        } <span class="keyword">catch</span> (<span class="type">Exception</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Parent Exception occurs"</span>);
        }
    }
}`,
                    output: "Arithmetic Exception occurs"
                },
                {
                    question: "Write a Java program to show an example of nested try block.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">NestedTry</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span> args[]) {
        <span class="keyword">try</span> { <span class="comment">// Outer try block</span>
            <span class="keyword">try</span> { <span class="comment">// Inner try block 1</span>
                <span class="type">System</span>.out.println(<span class="string">"Going to divide by 0"</span>);
                <span class="keyword">int</span> b = 39 / 0;
            } <span class="keyword">catch</span> (<span class="type">ArithmeticException</span> e) {
                <span class="type">System</span>.out.println(e);
            }
            <span class="keyword">try</span> { <span class="comment">// Inner try block 2</span>
                <span class="keyword">int</span> a[] = <span class="keyword">new</span> <span class="keyword">int</span>[5];
                a[5] = 4;
            } <span class="keyword">catch</span> (<span class="type">ArrayIndexOutOfBoundsException</span> e) {
                <span class="type">System</span>.out.println(e);
            }
            <span class="type">System</span>.out.println(<span class="string">"other statement"</span>);
        } <span class="keyword">catch</span> (<span class="type">Exception</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"handled the exception (outer catch)"</span>);
        }
        <span class="type">System</span>.out.println(<span class="string">"normal flow.."</span>);
    }
}`,
                    output: "Going to divide by 0\njava.lang.ArithmeticException: / by zero\njava.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5\nother statement\nnormal flow.."
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (ehData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                ehData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = ehData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('functions-page')) {
            const funcData = [
                {
                    question: "Write a Java method to find the smallest number among three numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SmallestNumber</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"The smallest value is "</span> + smallest(25, 37, 29));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">double</span> smallest(<span class="keyword">double</span> x, <span class="keyword">double</span> y, <span class="keyword">double</span> z) {
        <span class="keyword">return</span> <span class="type">Math</span>.min(<span class="type">Math</span>.min(x, y), z);
    }
}`,
                    output: "The smallest value is 25.0"
                },
                {
                    question: "Write a Java method to compute the average of three numbers.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AverageOfThree</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"The average value is "</span> + average(10, 20, 30));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">double</span> average(<span class="keyword">double</span> x, <span class="keyword">double</span> y, <span class="keyword">double</span> z) {
        <span class="keyword">return</span> (x + y + z) / 3;
    }
}`,
                    output: "The average value is 20.0"
                },
                {
                    question: "Write a Java method to display the middle character of a string. Note: a) If the length of the string is odd, there will be one middle character. b) If the length of the string is even, there will be two middle characters.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MiddleCharacter</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Middle char of 'Java': "</span> + getMiddle(<span class="string">"Java"</span>));
        <span class="type">System</span>.out.println(<span class="string">"Middle char of 'Hello': "</span> + getMiddle(<span class="string">"Hello"</span>));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="type">String</span> getMiddle(<span class="type">String</span> str) {
        <span class="keyword">int</span> len = str.length();
        <span class="keyword">int</span> middle = len / 2;
        <span class="keyword">if</span> (len % 2 == 0) {
            <span class="keyword">return</span> str.substring(middle - 1, middle + 1);
        } <span class="keyword">else</span> {
            <span class="keyword">return</span> <span class="type">String</span>.valueOf(str.charAt(middle));
        }
    }
}`,
                    output: "Middle char of 'Java': av\nMiddle char of 'Hello': l"
                },
                {
                    question: "Write a Java method to count all the words in a string.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">WordCounter</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> text = <span class="string">"The quick brown fox."</span>;
        <span class="type">System</span>.out.println(<span class="string">"Number of words: "</span> + countWords(text));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">int</span> countWords(<span class="type">String</span> str) {
        <span class="keyword">if</span> (str == <span class="keyword">null</span> || str.trim().isEmpty()) <span class="keyword">return</span> 0;
        <span class="keyword">return</span> str.trim().split(<span class="string">"\\s+"</span>).length;
    }
}`,
                    output: "Number of words: 4"
                },
                {
                    question: "Write a Java method to compute the future investment value at a given interest rate for a specified number of years.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">InvestmentCalculator</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.format(<span class="string">"Future value: %.2f"</span>, futureValue(1000, 5, 10));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">double</span> futureValue(<span class="keyword">double</span> amount, <span class="keyword">double</span> rate, <span class="keyword">int</span> years) {
        <span class="keyword">double</span> monthlyRate = rate / 100.0 / 12.0;
        <span class="keyword">int</span> months = years * 12;
        <span class="keyword">return</span> amount * <span class="type">Math</span>.pow(1 + monthlyRate, months);
    }
}`,
                    output: "Future value: 1647.01"
                },
                {
                    question: "Write a Java method to print characters between two characters (i.e. A to P).",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PrintCharsBetween</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        printChars(<span class="string">'A'</span>, <span class="string">'P'</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> printChars(<span class="keyword">char</span> start, <span class="keyword">char</span> end) {
        <span class="keyword">for</span> (<span class="keyword">char</span> c = ++start; c < end; c++) {
            <span class="type">System</span>.out.print(c + <span class="string">" "</span>);
        }
    }
}`,
                    output: "B C D E F G H I J K L M N O "
                },
                {
                    question: "Write a Java method to check whether a string is a valid password. Rules: At least 8 chars, contains a digit.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PasswordValidator</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Is 'password123' valid? "</span> + isValid(<span class="string">"password123"</span>));
        <span class="type">System</span>.out.println(<span class="string">"Is 'pass' valid? "</span> + isValid(<span class="string">"pass"</span>));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isValid(<span class="type">String</span> password) {
        <span class="keyword">if</span> (password.length() < 8) <span class="keyword">return</span> <span class="keyword">false</span>;
        <span class="keyword">return</span> password.matches(<span class="string">".*\\d.*"</span>);
    }
}`,
                    output: "Is 'password123' valid? true\nIs 'pass' valid? false"
                },
                {
                    question: "Write a Java method to display the current date and time.",
                    code: `<span class="keyword">import</span> java.time.LocalDateTime;
<span class="keyword">import</span> java.time.format.DateTimeFormatter;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CurrentDateTime</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        displayCurrentTime();
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> displayCurrentTime() {
        <span class="type">DateTimeFormatter</span> dtf = <span class="type">DateTimeFormatter</span>.ofPattern(<span class="string">"yyyy/MM/dd HH:mm:ss"</span>);
        <span class="type">LocalDateTime</span> now = <span class="type">LocalDateTime</span>.now();
        <span class="type">System</span>.out.println(dtf.format(now));
    }
}`,
                    output: "2024/05/21 14:45:01"
                },
                {
                    question: "Write a Java method to find all twin prime numbers less than 100.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TwinPrimes</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        findTwinPrimes(100);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> findTwinPrimes(<span class="keyword">int</span> limit) {
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 2; i < limit - 2; i++) {
            <span class="keyword">if</span> (isPrime(i) && isPrime(i + 2)) {
                <span class="type">System</span>.out.printf(<span class="string">"(%d, %d)\n"</span>, i, i + 2);
            }
        }
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isPrime(<span class="keyword">int</span> n) {
        <span class="keyword">if</span> (n <= 1) <span class="keyword">return</span> <span class="keyword">false</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 2; i <= <span class="type">Math</span>.sqrt(n); i++) {
            <span class="keyword">if</span> (n % i == 0) <span class="keyword">return</span> <span class="keyword">false</span>;
        }
        <span class="keyword">return</span> <span class="keyword">true</span>;
    }
}`,
                    output: "(3, 5)\n(5, 7)\n(11, 13)\n(17, 19)\n(29, 31)\n(41, 43)\n(59, 61)\n(71, 73)"
                },
                {
                    question: "Write a Java method to count the number of digits in an integer with the value 2.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountTwos</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Count of 2s in 25282: "</span> + countTwos(25282));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">int</span> countTwos(<span class="keyword">int</span> n) {
        <span class="keyword">int</span> count = 0;
        <span class="type">String</span> s = <span class="type">String</span>.valueOf(n);
        <span class="keyword">for</span> (<span class="keyword">char</span> c : s.toCharArray()) {
            <span class="keyword">if</span> (c == <span class="string">'2'</span>) count++;
        }
        <span class="keyword">return</span> count;
    }
}`,
                    output: "Count of 2s in 25282: 3"
                },
                {
                    question: "Write a Java method that accepts three integers and checks whether they are consecutive or not.",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ConsecutiveCheck</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Are 4,5,6 consecutive? "</span> + areConsecutive(4, 5, 6));
        <span class="type">System</span>.out.println(<span class="string">"Are 4,5,7 consecutive? "</span> + areConsecutive(4, 5, 7));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> areConsecutive(<span class="keyword">int</span> a, <span class="keyword">int</span> b, <span class="keyword">int</span> c) {
        <span class="keyword">int</span>[] nums = {a, b, c};
        <span class="type">Arrays</span>.sort(nums);
        <span class="keyword">return</span> nums[1] == nums[0] + 1 && nums[2] == nums[1] + 1;
    }
}`,
                    output: "Are 4,5,6 consecutive? true\nAre 4,5,7 consecutive? false"
                },
                {
                    question: "Write a Java method that accepts three integers and returns true if one is the middle point between the other two integers.",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MiddlePoint</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Is 4 a middle point for 2,6? "</span> + isMiddle(2, 4, 6));
        <span class="type">System</span>.out.println(<span class="string">"Is 3 a middle point for 2,6? "</span> + isMiddle(2, 3, 6));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> isMiddle(<span class="keyword">int</span> a, <span class="keyword">int</span> b, <span class="keyword">int</span> c) {
        <span class="keyword">int</span>[] nums = {a, b, c};
        <span class="type">Arrays</span>.sort(nums);
        <span class="keyword">return</span> nums[1] - nums[0] == nums[2] - nums[1];
    }
}`,
                    output: "Is 4 a middle point for 2,6? true\nIs 3 a middle point for 2,6? false"
                },
                {
                    question: "Write a Java method that checks whether all the characters in a given string are vowels (a, e, i, o, u) or not.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AllVowels</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Is 'aeiou' all vowels? "</span> + areAllVowels(<span class="string">"aeiou"</span>));
        <span class="type">System</span>.out.println(<span class="string">"Is 'hello' all vowels? "</span> + areAllVowels(<span class="string">"hello"</span>));
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> areAllVowels(<span class="type">String</span> s) {
        <span class="keyword">return</span> s.toLowerCase().matches(<span class="string">"[aeiou]+"</span>);
    }
}`,
                    output: "Is 'aeiou' all vowels? true\nIs 'hello' all vowels? false"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (funcData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                funcData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = funcData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('gui-awt-page')) {
            const awtData = [
                {
                    question: "Create a simple AWT application that displays a button with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutButton</span> {
    <span class="type">AWTFlowLayoutButton</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"FlowLayout Example"</span>);
        <span class="type">Button</span> b = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Click Me"</span>);
        f.add(b);
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>()); <span class="comment">// Default layout for Frame is BorderLayout</span>
        f.setSize(300, 100);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutButton</span>();
    }
}`,
                    output: "A frame appears with a button centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a button with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutButton</span> {
    <span class="type">AWTCustomLayoutButton</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Custom Layout Example"</span>);
        <span class="type">Button</span> b = <span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Click Me"</span>);
        b.setBounds(100, 50, 80, 30); <span class="comment">// x, y, width, height</span>
        f.add(b);
        f.setLayout(<span class="keyword">null</span>); <span class="comment">// Using null layout for custom positioning</span>
        f.setSize(300, 150);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutButton</span>();
    }
}`,
                    output: "A frame appears with a button placed at the specific coordinates (100, 50)."
                },
                {
                    question: "Create a simple AWT application that displays multiple buttons with BorderLayout manager (North, East, West, South, Center).",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTBorderLayout</span> {
    <span class="type">AWTBorderLayout</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"BorderLayout Example"</span>);
        f.add(<span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"North"</span>), <span class="type">BorderLayout</span>.NORTH);
        f.add(<span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"South"</span>), <span class="type">BorderLayout</span>.SOUTH);
        f.add(<span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"East"</span>), <span class="type">BorderLayout</span>.EAST);
        f.add(<span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"West"</span>), <span class="type">BorderLayout</span>.WEST);
        f.add(<span class="keyword">new</span> <span class="type">Button</span>(<span class="string">"Center"</span>), <span class="type">BorderLayout</span>.CENTER);
        f.setSize(300, 300);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTBorderLayout</span>();
    }
}`,
                    output: "A frame appears with five buttons, each positioned at one of the five regions of the border layout."
                },
                {
                    question: "Create a simple AWT application that displays a TextField with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutTextField</span> {
    <span class="type">AWTFlowLayoutTextField</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"TextField FlowLayout"</span>);
        <span class="type">TextField</span> tf = <span class="keyword">new</span> <span class="type">TextField</span>(<span class="string">"Enter text here"</span>, 20);
        f.add(tf);
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        f.setSize(300, 100);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutTextField</span>();
    }
}`,
                    output: "A frame appears with a text field centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a TextField with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutTextField</span> {
    <span class="type">AWTCustomLayoutTextField</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"TextField Custom Layout"</span>);
        <span class="type">TextField</span> tf = <span class="keyword">new</span> <span class="type">TextField</span>(<span class="string">"Custom Position"</span>);
        tf.setBounds(50, 50, 200, 30);
        f.add(tf);
        f.setLayout(<span class="keyword">null</span>);
        f.setSize(300, 150);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutTextField</span>();
    }
}`,
                    output: "A frame appears with a text field positioned at coordinates (50, 50)."
                },
                {
                    question: "Create a simple AWT application that displays a Checkbox with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutCheckbox</span> {
    <span class="type">AWTFlowLayoutCheckbox</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Checkbox FlowLayout"</span>);
        <span class="type">Checkbox</span> cb = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Enable Feature"</span>);
        f.add(cb);
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        f.setSize(300, 100);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutCheckbox</span>();
    }
}`,
                    output: "A frame appears with a checkbox labeled 'Enable Feature' centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a Checkbox with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutCheckbox</span> {
    <span class="type">AWTCustomLayoutCheckbox</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Checkbox Custom Layout"</span>);
        <span class="type">Checkbox</span> cb = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Option 1"</span>);
        cb.setBounds(100, 50, 100, 30);
        f.add(cb);
        f.setLayout(<span class="keyword">null</span>);
        f.setSize(300, 150);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutCheckbox</span>();
    }
}`,
                    output: "A frame appears with a checkbox positioned at coordinates (100, 50)."
                },
                {
                    question: "Create a simple AWT application that displays a Label with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutLabel</span> {
    <span class="type">AWTFlowLayoutLabel</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Label FlowLayout"</span>);
        <span class="type">Label</span> label = <span class="keyword">new</span> <span class="type">Label</span>(<span class="string">"This is a label."</span>);
        f.add(label);
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        f.setSize(300, 100);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutLabel</span>();
    }
}`,
                    output: "A frame appears with a text label centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a Label with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutLabel</span> {
    <span class="type">AWTCustomLayoutLabel</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Label Custom Layout"</span>);
        <span class="type">Label</span> label = <span class="keyword">new</span> <span class="type">Label</span>(<span class="string">"Username:"</span>);
        label.setBounds(50, 50, 100, 30);
        f.add(label);
        f.setLayout(<span class="keyword">null</span>);
        f.setSize(300, 150);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutLabel</span>();
    }
}`,
                    output: "A frame appears with a text label positioned at coordinates (50, 50)."
                },
                {
                    question: "Create a simple AWT application that displays a Choice with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutChoice</span> {
    <span class="type">AWTFlowLayoutChoice</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Choice FlowLayout"</span>);
        <span class="type">Choice</span> c = <span class="keyword">new</span> <span class="type">Choice</span>();
        c.add(<span class="string">"Item 1"</span>); c.add(<span class="string">"Item 2"</span>); c.add(<span class="string">"Item 3"</span>);
        f.add(c);
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        f.setSize(300, 100);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutChoice</span>();
    }
}`,
                    output: "A frame appears with a dropdown choice menu centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a Choice with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutChoice</span> {
    <span class="type">AWTCustomLayoutChoice</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Choice Custom Layout"</span>);
        <span class="type">Choice</span> c = <span class="keyword">new</span> <span class="type">Choice</span>();
        c.setBounds(100, 50, 100, 30);
        c.add(<span class="string">"Red"</span>); c.add(<span class="string">"Green"</span>); c.add(<span class="string">"Blue"</span>);
        f.add(c);
        f.setLayout(<span class="keyword">null</span>);
        f.setSize(300, 150);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutChoice</span>();
    }
}`,
                    output: "A frame appears with a dropdown choice menu positioned at coordinates (100, 50)."
                },
                {
                    question: "Create a simple AWT application that displays a CheckboxGroup with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutCheckboxGroup</span> {
    <span class="type">AWTFlowLayoutCheckboxGroup</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Radio Button FlowLayout"</span>);
        <span class="type">CheckboxGroup</span> cbg = <span class="keyword">new</span> <span class="type">CheckboxGroup</span>();
        f.add(<span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Male"</span>, cbg, <span class="keyword">true</span>));
        f.add(<span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Female"</span>, cbg, <span class="keyword">false</span>));
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        f.setSize(300, 100);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutCheckboxGroup</span>();
    }
}`,
                    output: "A frame appears with two radio buttons ('Male' and 'Female') centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a CheckboxGroup with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutCheckboxGroup</span> {
    <span class="type">AWTCustomLayoutCheckboxGroup</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Radio Button Custom Layout"</span>);
        <span class="type">CheckboxGroup</span> cbg = <span class="keyword">new</span> <span class="type">CheckboxGroup</span>();
        <span class="type">Checkbox</span> cb1 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"Yes"</span>, cbg, <span class="keyword">false</span>);
        cb1.setBounds(100, 50, 50, 30);
        <span class="type">Checkbox</span> cb2 = <span class="keyword">new</span> <span class="type">Checkbox</span>(<span class="string">"No"</span>, cbg, <span class="keyword">true</span>);
        cb2.setBounds(100, 80, 50, 30);
        f.add(cb1); f.add(cb2);
        f.setLayout(<span class="keyword">null</span>);
        f.setSize(300, 150);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutCheckboxGroup</span>();
    }
}`,
                    output: "A frame appears with two radio buttons ('Yes' and 'No') positioned at specific coordinates."
                },
                {
                    question: "Create a simple AWT application that displays a List with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutList</span> {
    <span class="type">AWTFlowLayoutList</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"List FlowLayout"</span>);
        <span class="type">List</span> list = <span class="keyword">new</span> <span class="type">List</span>(5);
        list.add(<span class="string">"Item 1"</span>); list.add(<span class="string">"Item 2"</span>); list.add(<span class="string">"Item 3"</span>);
        f.add(list);
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        f.setSize(300, 150);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutList</span>();
    }
}`,
                    output: "A frame appears with a scrollable list of items centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a List with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutList</span> {
    <span class="type">AWTCustomLayoutList</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"List Custom Layout"</span>);
        <span class="type">List</span> list = <span class="keyword">new</span> <span class="type">List</span>(5);
        list.setBounds(100, 50, 100, 80);
        list.add(<span class="string">"Apple"</span>); list.add(<span class="string">"Banana"</span>); list.add(<span class="string">"Cherry"</span>);
        f.add(list);
        f.setLayout(<span class="keyword">null</span>);
        f.setSize(300, 200);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutList</span>();
    }
}`,
                    output: "A frame appears with a scrollable list of items positioned at coordinates (100, 50)."
                },
                {
                    question: "Create a simple AWT application that displays a TextArea with FlowLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTFlowLayoutTextArea</span> {
    <span class="type">AWTFlowLayoutTextArea</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"TextArea FlowLayout"</span>);
        <span class="type">TextArea</span> ta = <span class="keyword">new</span> <span class="type">TextArea</span>(<span class="string">"Sample text"</span>, 5, 20);
        f.add(ta);
        f.setLayout(<span class="keyword">new</span> <span class="type">FlowLayout</span>());
        f.setSize(300, 200);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTFlowLayoutTextArea</span>();
    }
}`,
                    output: "A frame appears with a multi-line text area centered at the top."
                },
                {
                    question: "Create a simple AWT application that displays a TextArea with Custom Layout.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTCustomLayoutTextArea</span> {
    <span class="type">AWTCustomLayoutTextArea</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"TextArea Custom Layout"</span>);
        <span class="type">TextArea</span> ta = <span class="keyword">new</span> <span class="type">TextArea</span>(<span class="string">"Comments"</span>);
        ta.setBounds(50, 50, 200, 100);
        f.add(ta);
        f.setLayout(<span class="keyword">null</span>);
        f.setSize(300, 200);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTCustomLayoutTextArea</span>();
    }
}`,
                    output: "A frame appears with a multi-line text area positioned at coordinates (50, 50)."
                },
                {
                    question: "Create a simple AWT application design a calculator that displays buttons, TextField with GridLayout manager.",
                    code: `<span class="keyword">import</span> java.awt.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AWTGridLayoutCalculator</span> {
    <span class="type">AWTGridLayoutCalculator</span>() {
        <span class="type">Frame</span> f = <span class="keyword">new</span> <span class="type">Frame</span>(<span class="string">"Calculator"</span>);
        <span class="type">TextField</span> tf = <span class="keyword">new</span> <span class="type">TextField</span>();
        f.add(tf, <span class="type">BorderLayout</span>.NORTH);

        <span class="type">Panel</span> p = <span class="keyword">new</span> <span class="type">Panel</span>();
        p.setLayout(<span class="keyword">new</span> <span class="type">GridLayout</span>(4, 4));
        <span class="type">String</span>[] buttons = {
            <span class="string">"7"</span>, <span class="string">"8"</span>, <span class="string">"9"</span>, <span class="string">"/"</span>,
            <span class="string">"4"</span>, <span class="string">"5"</span>, <span class="string">"6"</span>, <span class="string">"*"</span>,
            <span class="string">"1"</span>, <span class="string">"2"</span>, <span class="string">"3"</span>, <span class="string">"-"</span>,
            <span class="string">"0"</span>, <span class="string">"."</span>, <span class="string">"="</span>, <span class="string">"+"</span>
        };
        <span class="keyword">for</span> (<span class="type">String</span> label : buttons) {
            p.add(<span class="keyword">new</span> <span class="type">Button</span>(label));
        }
        f.add(p, <span class="type">BorderLayout</span>.CENTER);
        f.setSize(300, 300);
        f.setVisible(<span class="keyword">true</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">AWTGridLayoutCalculator</span>();
    }
}`,
                    output: "A frame appears with a text field at the top and a 4x4 grid of calculator buttons below it."
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (awtData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                awtData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = awtData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('inheritance-page')) {
            const inheritanceData = [
                {
                    question: "Write a Java program to create a class called Animal with a method called makeSound(). Create a subclass called Cat that overrides the makeSound() method to bark.",
                    code: `<span class="keyword">class</span> <span class="type">Animal</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> makeSound() {
        <span class="type">System</span>.out.println(<span class="string">"The animal makes a sound."</span>);
    }
}

<span class="keyword">class</span> <span class="type">Cat</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> makeSound() {
        <span class="type">System</span>.out.println(<span class="string">"The cat barks."</span>); <span class="comment">// As per the requirement</span>
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestAnimal</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Animal</span> animal = <span class="keyword">new</span> <span class="type">Animal</span>();
        <span class="type">Cat</span> cat = <span class="keyword">new</span> <span class="type">Cat</span>();
        animal.makeSound();
        cat.makeSound();
    }
}`,
                    output: "The animal makes a sound.\nThe cat barks."
                },
                {
                    question: "Write a Java program to create a class called Vehicle with a method called drive(). Create a subclass called Car that overrides the drive() method to print \"Repairing a car\".",
                    code: `<span class="keyword">class</span> <span class="type">Vehicle</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> drive() {
        <span class="type">System</span>.out.println(<span class="string">"Driving the vehicle."</span>);
    }
}

<span class="keyword">class</span> <span class="type">Car</span> <span class="keyword">extends</span> <span class="type">Vehicle</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> drive() {
        <span class="type">System</span>.out.println(<span class="string">"Repairing a car"</span>);
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestVehicle</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Vehicle</span> vehicle = <span class="keyword">new</span> <span class="type">Vehicle</span>();
        <span class="type">Car</span> car = <span class="keyword">new</span> <span class="type">Car</span>();
        vehicle.drive();
        car.drive();
    }
}`,
                    output: "Driving the vehicle.\nRepairing a car"
                },
                {
                    question: "Write a Java program to create a class called Shape with a method called getArea(). Create a subclass called Rectangle that overrides the getArea() method to calculate the area of a rectangle.",
                    code: `<span class="keyword">class</span> <span class="type">Shape</span> {
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() {
        <span class="keyword">return</span> 0.0;
    }
}

<span class="keyword">class</span> <span class="type">Rectangle</span> <span class="keyword">extends</span> <span class="type">Shape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> width;
    <span class="keyword">private</span> <span class="keyword">double</span> height;

    <span class="keyword">public</span> <span class="type">Rectangle</span>(<span class="keyword">double</span> width, <span class="keyword">double</span> height) {
        <span class="keyword">this</span>.width = width;
        <span class="keyword">this</span>.height = height;
    }

    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() {
        <span class="keyword">return</span> width * height;
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestShape</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Rectangle</span> rect = <span class="keyword">new</span> <span class="type">Rectangle</span>(5, 10);
        <span class="type">System</span>.out.println(<span class="string">"Area of rectangle: "</span> + rect.getArea());
    }
}`,
                    output: "Area of rectangle: 50.0"
                },
                {
                    question: "Write a Java program to create a class called Employee with methods called work() and getSalary(). Create a subclass called HRManager that overrides the work() method and adds a new method called addEmployee().",
                    code: `<span class="keyword">class</span> <span class="type">Employee</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> work() {
        <span class="type">System</span>.out.println(<span class="string">"Working as an employee."</span>);
    }
    <span class="keyword">public</span> <span class="keyword">double</span> getSalary() {
        <span class="keyword">return</span> 50000.0;
    }
}

<span class="keyword">class</span> <span class="type">HRManager</span> <span class="keyword">extends</span> <span class="type">Employee</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> work() {
        <span class="type">System</span>.out.println(<span class="string">"Managing human resources."</span>);
    }
    <span class="keyword">public</span> <span class="keyword">void</span> addEmployee() {
        <span class="type">System</span>.out.println(<span class="string">"Adding a new employee."</span>);
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestEmployee</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">HRManager</span> manager = <span class="keyword">new</span> <span class="type">HRManager</span>();
        manager.work();
        manager.addEmployee();
        <span class="type">System</span>.out.println(<span class="string">"Salary: "</span> + manager.getSalary());
    }
}`,
                    output: "Managing human resources.\nAdding a new employee.\nSalary: 50000.0"
                },
                {
                    question: "Write a Java program to create a class known as \"BankAccount\" with methods called deposit() and withdraw(). Create a subclass called SavingsAccount that overrides the withdraw() method to prevent withdrawals if the account balance falls below one hundred.",
                    code: `<span class="keyword">class</span> <span class="type">BankAccount</span> {
    <span class="keyword">protected</span> <span class="keyword">double</span> balance;
    <span class="keyword">public</span> <span class="keyword">void</span> deposit(<span class="keyword">double</span> amount) { balance += amount; }
    <span class="keyword">public</span> <span class="keyword">void</span> withdraw(<span class="keyword">double</span> amount) { balance -= amount; }
}

<span class="keyword">class</span> <span class="type">SavingsAccount</span> <span class="keyword">extends</span> <span class="type">BankAccount</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> withdraw(<span class="keyword">double</span> amount) {
        <span class="keyword">if</span> (balance - amount < 100) {
            <span class="type">System</span>.out.println(<span class="string">"Withdrawal failed. Minimum balance of 100 required."</span>);
        } <span class="keyword">else</span> {
            balance -= amount;
        }
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestAccount</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">SavingsAccount</span> account = <span class="keyword">new</span> <span class="type">SavingsAccount</span>();
        account.deposit(500);
        account.withdraw(450); <span class="comment">// This will fail</span>
        account.withdraw(300); <span class="comment">// This will succeed</span>
        <span class="type">System</span>.out.println(<span class="string">"Final balance: "</span> + account.balance);
    }
}`,
                    output: "Withdrawal failed. Minimum balance of 100 required.\nFinal balance: 200.0"
                },
                {
                    question: "Write a Java program to create a class called Animal with a method named move(). Create a subclass called Cheetah that overrides the move() method to run.",
                    code: `<span class="keyword">class</span> <span class="type">Animal</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> move() {
        <span class="type">System</span>.out.println(<span class="string">"Animal is moving."</span>);
    }
}

<span class="keyword">class</span> <span class="type">Cheetah</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> move() {
        <span class="type">System</span>.out.println(<span class="string">"Cheetah is running."</span>);
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestMove</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Cheetah</span> cheetah = <span class="keyword">new</span> <span class="type">Cheetah</span>();
        cheetah.move();
    }
}`,
                    output: "Cheetah is running."
                },
                {
                    question: "Write a Java program to create a class known as Person with methods called getFirstName() and getLastName(). Create a subclass called Employee that adds a new method named getEmployeeId() and overrides the getLastName() method to include the employee's job title.",
                    code: `<span class="keyword">class</span> <span class="type">Person</span> {
    <span class="keyword">private</span> <span class="type">String</span> firstName, lastName;
    <span class="keyword">public</span> <span class="type">Person</span>(<span class="type">String</span> fn, <span class="type">String</span> ln) { <span class="keyword">this</span>.firstName = fn; <span class="keyword">this</span>.lastName = ln; }
    <span class="keyword">public</span> <span class="type">String</span> getFirstName() { <span class="keyword">return</span> firstName; }
    <span class="keyword">public</span> <span class="type">String</span> getLastName() { <span class="keyword">return</span> lastName; }
}

<span class="keyword">class</span> <span class="type">Employee</span> <span class="keyword">extends</span> <span class="type">Person</span> {
    <span class="keyword">private</span> <span class="keyword">int</span> employeeId;
    <span class="keyword">private</span> <span class="type">String</span> jobTitle;
    <span class="keyword">public</span> <span class="type">Employee</span>(<span class="type">String</span> fn, <span class="type">String</span> ln, <span class="keyword">int</span> id, <span class="type">String</span> title) {
        <span class="keyword">super</span>(fn, ln);
        <span class="keyword">this</span>.employeeId = id;
        <span class="keyword">this</span>.jobTitle = title;
    }
    <span class="keyword">public</span> <span class="keyword">int</span> getEmployeeId() { <span class="keyword">return</span> employeeId; }
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="type">String</span> getLastName() {
        <span class="keyword">return</span> <span class="keyword">super</span>.getLastName() + <span class="string">" ("</span> + jobTitle + <span class="string">")"</span>;
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestPerson</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Employee</span> emp = <span class="keyword">new</span> <span class="type">Employee</span>(<span class="string">"John"</span>, <span class="string">"Doe"</span>, 101, <span class="string">"Developer"</span>);
        <span class="type">System</span>.out.println(emp.getFirstName() + <span class="string">" "</span> + emp.getLastName());
    }
}`,
                    output: "John Doe (Developer)"
                },
                {
                    question: "Write a Java program to create a class called Shape with methods called getPerimeter() and getArea(). Create a subclass called Circle that overrides the getPerimeter() and getArea() methods to calculate the area and perimeter of a circle.",
                    code: `<span class="keyword">class</span> <span class="type">Shape</span> {
    <span class="keyword">public</span> <span class="keyword">double</span> getPerimeter() { <span class="keyword">return</span> 0.0; }
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() { <span class="keyword">return</span> 0.0; }
}

<span class="keyword">class</span> <span class="type">Circle</span> <span class="keyword">extends</span> <span class="type">Shape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> radius;
    <span class="keyword">public</span> <span class="type">Circle</span>(<span class="keyword">double</span> radius) { <span class="keyword">this</span>.radius = radius; }
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">double</span> getPerimeter() { <span class="keyword">return</span> 2 * <span class="type">Math</span>.PI * radius; }
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() { <span class="keyword">return</span> <span class="type">Math</span>.PI * radius * radius; }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestCircle</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Circle</span> circle = <span class="keyword">new</span> <span class="type">Circle</span>(5);
        <span class="type">System</span>.out.printf(<span class="string">"Area: %.2f, Perimeter: %.2f"</span>, circle.getArea(), circle.getPerimeter());
    }
}`,
                    output: "Area: 78.54, Perimeter: 31.42"
                },
                {
                    question: "Write a Java program to create a vehicle class hierarchy. The base class should be Vehicle, with subclasses Truck, Car and Motorcycle. Each subclass should have properties such as make, model, year, and fuel type. Implement methods for calculating fuel efficiency, distance traveled, and maximum speed.",
                    code: `<span class="comment">// This is a conceptual example. Implementation details will vary.</span>
<span class="keyword">class</span> <span class="type">Vehicle</span> { <span class="comment">/* make, model, year, fuelType */</span> }
<span class="keyword">class</span> <span class="type">Truck</span> <span class="keyword">extends</span> <span class="type">Vehicle</span> { <span class="comment">/* cargoCapacity */</span> }
<span class="keyword">class</span> <span class="type">Car</span> <span class="keyword">extends</span> <span class="type">Vehicle</span> { <span class="comment">/* numDoors */</span> }
<span class="keyword">class</span> <span class="type">Motorcycle</span> <span class="keyword">extends</span> <span class="type">Vehicle</span> { <span class="comment">/* hasSidecar */</span> }

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">VehicleHierarchy</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Car</span> myCar = <span class="keyword">new</span> <span class="type">Car</span>();
        <span class="comment">// myCar.calculateFuelEfficiency();</span>
        <span class="type">System</span>.out.println(<span class="string">"Vehicle hierarchy created."</span>);
    }
}`,
                    output: "Vehicle hierarchy created."
                },
                {
                    question: "Write a Java program that creates a class hierarchy for employees of a company. The base class should be Employee, with subclasses Manager, Developer, and Programmer. Each subclass should have properties such as name, address, salary, and job title. Implement methods for calculating bonuses, generating performance reports, and managing projects.",
                    code: `<span class="comment">// This is a conceptual example.</span>
<span class="keyword">class</span> <span class="type">Employee</span> { <span class="comment">/* name, address, salary, jobTitle */</span> }
<span class="keyword">class</span> <span class="type">Manager</span> <span class="keyword">extends</span> <span class="type">Employee</span> { <span class="comment">/* manageProjects() */</span> }
<span class="keyword">class</span> <span class="type">Developer</span> <span class="keyword">extends</span> <span class="type">Employee</span> { <span class="comment">/* calculateBonus() */</span> }
<span class="keyword">class</span> <span class="type">Programmer</span> <span class="keyword">extends</span> <span class="type">Developer</span> { <span class="comment">/* generatePerformanceReport() */</span> }

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CompanyHierarchy</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Manager</span> manager = <span class="keyword">new</span> <span class="type">Manager</span>();
        <span class="type">System</span>.out.println(<span class="string">"Employee hierarchy created."</span>);
    }
}`,
                    output: "Employee hierarchy created."
                },
                {
                    question: "Create a program, showing an example of super keyword.",
                    code: `<span class="keyword">class</span> <span class="type">Animal</span> {
    <span class="type">String</span> color = <span class="string">"white"</span>;
}
<span class="keyword">class</span> <span class="type">Dog</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="type">String</span> color = <span class="string">"black"</span>;
    <span class="keyword">void</span> printColor() {
        <span class="type">System</span>.out.println(<span class="string">"Dog color: "</span> + color); <span class="comment">// prints color of Dog class</span>
        <span class="type">System</span>.out.println(<span class="string">"Animal color: "</span> + <span class="keyword">super</span>.color); <span class="comment">// prints color of Animal class</span>
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestSuper</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">Dog</span>().printColor();
    }
}`,
                    output: "Dog color: black\nAnimal color: white"
                },
                {
                    question: "Create a program, showing an example of super function.",
                    code: `<span class="keyword">class</span> <span class="type">Animal</span> {
    <span class="type">Animal</span>() { <span class="type">System</span>.out.println(<span class="string">"animal is created"</span>); }
}
<span class="keyword">class</span> <span class="type">Dog</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="type">Dog</span>() {
        <span class="keyword">super</span>(); <span class="comment">// Calls the parent class constructor</span>
        <span class="type">System</span>.out.println(<span class="string">"dog is created"</span>);
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestSuperConstructor</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">Dog</span>();
    }
}`,
                    output: "animal is created\ndog is created"
                },
                {
                    question: "Create a program, showing an example of method overriding.",
                    code: `<span class="keyword">class</span> <span class="type">Vehicle</span> {
    <span class="keyword">void</span> run() { <span class="type">System</span>.out.println(<span class="string">"Vehicle is running"</span>); }
}
<span class="keyword">class</span> <span class="type">Bike</span> <span class="keyword">extends</span> <span class="type">Vehicle</span> {
    <span class="meta">@Override</span>
    <span class="keyword">void</span> run() { <span class="type">System</span>.out.println(<span class="string">"Bike is running safely"</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestOverriding</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Bike</span> obj = <span class="keyword">new</span> <span class="type">Bike</span>();
        obj.run();
    }
}`,
                    output: "Bike is running safely"
                },
                {
                    question: "Create a program, showing an example of dynamic method dispatch.",
                    code: `<span class="keyword">class</span> <span class="type">Animal</span> {
    <span class="keyword">void</span> eat() { <span class="type">System</span>.out.println(<span class="string">"animal is eating..."</span>); }
}
<span class="keyword">class</span> <span class="type">Dog</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="meta">@Override</span>
    <span class="keyword">void</span> eat() { <span class="type">System</span>.out.println(<span class="string">"dog is eating..."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestPolymorphism</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Animal</span> a = <span class="keyword">new</span> <span class="type">Dog</span>(); <span class="comment">// Upcasting</span>
        a.eat(); <span class="comment">// Dog's eat() method is called at runtime</span>
    }
}`,
                    output: "dog is eating..."
                },
                {
                    question: "Write a Java program to create an abstract class Animal with an abstract method called sound(). Create subclasses Lion and Tiger that extend the Animal class and implement the sound() method to make a specific sound for each animal.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Animal</span> {
    <span class="keyword">public</span> <span class="keyword">abstract</span> <span class="keyword">void</span> sound();
}
<span class="keyword">class</span> <span class="type">Lion</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> sound() { <span class="type">System</span>.out.println(<span class="string">"Lion roars."</span>); }
}
<span class="keyword">class</span> <span class="type">Tiger</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> sound() { <span class="type">System</span>.out.println(<span class="string">"Tiger growls."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestAbstract</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Animal</span> lion = <span class="keyword">new</span> <span class="type">Lion</span>();
        <span class="type">Animal</span> tiger = <span class="keyword">new</span> <span class="type">Tiger</span>();
        lion.sound();
        tiger.sound();
    }
}`,
                    output: "Lion roars.\nTiger growls."
                },
                {
                    question: "Write a Java program to create an abstract class Shape with abstract methods calculateArea() and calculatePerimeter(). Create subclasses Circle and Triangle that extend the Shape class and implement the respective methods to calculate the area and perimeter of each shape.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Shape</span> {
    <span class="keyword">abstract</span> <span class="keyword">double</span> calculateArea();
    <span class="keyword">abstract</span> <span class="keyword">double</span> calculatePerimeter();
}
<span class="keyword">class</span> <span class="type">Circle</span> <span class="keyword">extends</span> <span class="type">Shape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> radius;
    <span class="keyword">public</span> <span class="type">Circle</span>(<span class="keyword">double</span> radius) { <span class="keyword">this</span>.radius = radius; }
    <span class="keyword">double</span> calculateArea() { <span class="keyword">return</span> <span class="type">Math</span>.PI * radius * radius; }
    <span class="keyword">double</span> calculatePerimeter() { <span class="keyword">return</span> 2 * <span class="type">Math</span>.PI * radius; }
}
<span class="keyword">class</span> <span class="type">Triangle</span> <span class="keyword">extends</span> <span class="type">Shape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> a, b, c; <span class="comment">// sides</span>
    <span class="keyword">public</span> <span class="type">Triangle</span>(<span class="keyword">double</span> a, <span class="keyword">double</span> b, <span class="keyword">double</span> c) { <span class="keyword">this</span>.a = a; <span class="keyword">this</span>.b = b; <span class="keyword">this</span>.c = c; }
    <span class="keyword">double</span> calculateArea() { 
        <span class="keyword">double</span> s = (a + b + c) / 2;
        <span class="keyword">return</span> <span class="type">Math</span>.sqrt(s * (s - a) * (s - b) * (s - c));
    }
    <span class="keyword">double</span> calculatePerimeter() { <span class="keyword">return</span> a + b + c; }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestShapeAbstract</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Shape</span> circle = <span class="keyword">new</span> <span class="type">Circle</span>(5);
        <span class="type">Shape</span> triangle = <span class="keyword">new</span> <span class="type">Triangle</span>(3, 4, 5);
        <span class="type">System</span>.out.printf(<span class="string">"Circle Area: %.2f\n"</span>, circle.calculateArea());
        <span class="type">System</span>.out.printf(<span class="string">"Triangle Area: %.2f\n"</span>, triangle.calculateArea());
    }
}`,
                    output: "Circle Area: 78.54\nTriangle Area: 6.00"
                },
                {
                    question: "Write a Java program to create an abstract class BankAccount with abstract methods deposit() and withdraw(). Create subclasses: SavingsAccount and CurrentAccount that extend the BankAccount class and implement the respective methods to handle deposits and withdrawals for each account type.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">BankAccount</span> {
    <span class="keyword">protected</span> <span class="keyword">double</span> balance = 0;
    <span class="keyword">abstract</span> <span class="keyword">void</span> deposit(<span class="keyword">double</span> amount);
    <span class="keyword">abstract</span> <span class="keyword">void</span> withdraw(<span class="keyword">double</span> amount);
}
<span class="keyword">class</span> <span class="type">SavingsAccount</span> <span class="keyword">extends</span> <span class="type">BankAccount</span> {
    <span class="keyword">void</span> deposit(<span class="keyword">double</span> amount) { balance += amount; }
    <span class="keyword">void</span> withdraw(<span class="keyword">double</span> amount) {
        <span class="keyword">if</span> (balance - amount >= 100) balance -= amount;
        <span class="keyword">else</span> <span class="type">System</span>.out.println(<span class="string">"Savings: Insufficient balance for withdrawal."</span>);
    }
}
<span class="keyword">class</span> <span class="type">CurrentAccount</span> <span class="keyword">extends</span> <span class="type">BankAccount</span> {
    <span class="keyword">void</span> deposit(<span class="keyword">double</span> amount) { balance += amount; }
    <span class="keyword">void</span> withdraw(<span class="keyword">double</span> amount) { balance -= amount; } <span class="comment">// Allows overdraft</span>
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestBank</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">BankAccount</span> savings = <span class="keyword">new</span> <span class="type">SavingsAccount</span>();
        savings.deposit(500);
        savings.withdraw(450); <span class="comment">// Fails</span>
        <span class="type">System</span>.out.println(<span class="string">"Savings Balance: "</span> + savings.balance);
    }
}`,
                    output: "Savings: Insufficient balance for withdrawal.\nSavings Balance: 500.0"
                },
                {
                    question: "Write a Java program to create an abstract class Animal with abstract methods eat() and sleep(). Create subclasses Lion, Tiger, and Deer that extend the Animal class and implement the eat() and sleep() methods differently based on their specific behavior.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Animal</span> {
    <span class="keyword">abstract</span> <span class="keyword">void</span> eat();
    <span class="keyword">abstract</span> <span class="keyword">void</span> sleep();
}
<span class="keyword">class</span> <span class="type">Lion</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="keyword">void</span> eat() { <span class="type">System</span>.out.println(<span class="string">"Lion eats meat."</span>); }
    <span class="keyword">void</span> sleep() { <span class="type">System</span>.out.println(<span class="string">"Lion sleeps on a rock."</span>); }
}
<span class="keyword">class</span> <span class="type">Deer</span> <span class="keyword">extends</span> <span class="type">Animal</span> {
    <span class="keyword">void</span> eat() { <span class="type">System</span>.out.println(<span class="string">"Deer eats grass."</span>); }
    <span class="keyword">void</span> sleep() { <span class="type">System</span>.out.println(<span class="string">"Deer sleeps in the field."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestZoo</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Animal</span> lion = <span class="keyword">new</span> <span class="type">Lion</span>();
        lion.eat();
        <span class="type">Animal</span> deer = <span class="keyword">new</span> <span class="type">Deer</span>();
        deer.eat();
    }
}`,
                    output: "Lion eats meat.\nDeer eats grass."
                },
                {
                    question: "Write a Java program to create an abstract class Employee with abstract methods calculateSalary() and displayInfo(). Create subclasses Manager and Programmer that extend the Employee class and implement the respective methods to calculate salary and display information for each role.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Employee</span> {
    <span class="type">String</span> name;
    <span class="keyword">abstract</span> <span class="keyword">void</span> calculateSalary();
    <span class="keyword">abstract</span> <span class="keyword">void</span> displayInfo();
}
<span class="keyword">class</span> <span class="type">Manager</span> <span class="keyword">extends</span> <span class="type">Employee</span> {
    <span class="keyword">void</span> calculateSalary() { <span class="type">System</span>.out.println(<span class="string">"Manager Salary: 100000"</span>); }
    <span class="keyword">void</span> displayInfo() { <span class="type">System</span>.out.println(<span class="string">"Role: Manager"</span>); }
}
<span class="keyword">class</span> <span class="type">Programmer</span> <span class="keyword">extends</span> <span class="type">Employee</span> {
    <span class="keyword">void</span> calculateSalary() { <span class="type">System</span>.out.println(<span class="string">"Programmer Salary: 80000"</span>); }
    <span class="keyword">void</span> displayInfo() { <span class="type">System</span>.out.println(<span class="string">"Role: Programmer"</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestCompany</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Employee</span> manager = <span class="keyword">new</span> <span class="type">Manager</span>();
        manager.displayInfo();
        manager.calculateSalary();
    }
}`,
                    output: "Role: Manager\nManager Salary: 100000"
                },
                {
                    question: "Write a Java program to create an abstract class Shape3D with abstract methods calculateVolume() and calculateSurfaceArea(). Create subclasses Sphere and Cube that extend the Shape3D class and implement the respective methods to calculate the volume and surface area of each shape.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Shape3D</span> {
    <span class="keyword">abstract</span> <span class="keyword">double</span> calculateVolume();
    <span class="keyword">abstract</span> <span class="keyword">double</span> calculateSurfaceArea();
}
<span class="keyword">class</span> <span class="type">Sphere</span> <span class="keyword">extends</span> <span class="type">Shape3D</span> {
    <span class="keyword">double</span> r;
    <span class="type">Sphere</span>(<span class="keyword">double</span> r) { <span class="keyword">this</span>.r = r; }
    <span class="keyword">double</span> calculateVolume() { <span class="keyword">return</span> (4.0/3.0) * <span class="type">Math</span>.PI * <span class="type">Math</span>.pow(r, 3); }
    <span class="keyword">double</span> calculateSurfaceArea() { <span class="keyword">return</span> 4 * <span class="type">Math</span>.PI * r * r; }
}
<span class="keyword">class</span> <span class="type">Cube</span> <span class="keyword">extends</span> <span class="type">Shape3D</span> {
    <span class="keyword">double</span> side;
    <span class="type">Cube</span>(<span class="keyword">double</span> side) { <span class="keyword">this</span>.side = side; }
    <span class="keyword">double</span> calculateVolume() { <span class="keyword">return</span> side * side * side; }
    <span class="keyword">double</span> calculateSurfaceArea() { <span class="keyword">return</span> 6 * side * side; }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Test3DShapes</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Shape3D</span> cube = <span class="keyword">new</span> <span class="type">Cube</span>(5);
        <span class="type">System</span>.out.printf(<span class="string">"Cube Volume: %.2f\n"</span>, cube.calculateVolume());
    }
}`,
                    output: "Cube Volume: 125.00"
                },
                {
                    question: "Write a Java program to create an abstract class Vehicle with abstract methods startEngine() and stopEngine(). Create subclasses Car and Motorcycle that extend the Vehicle class and implement the respective methods to start and stop the engines for each vehicle type.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Vehicle</span> {
    <span class="keyword">abstract</span> <span class="keyword">void</span> startEngine();
    <span class="keyword">abstract</span> <span class="keyword">void</span> stopEngine();
}
<span class="keyword">class</span> <span class="type">Car</span> <span class="keyword">extends</span> <span class="type">Vehicle</span> {
    <span class="keyword">void</span> startEngine() { <span class="type">System</span>.out.println(<span class="string">"Car engine started."</span>); }
    <span class="keyword">void</span> stopEngine() { <span class="type">System</span>.out.println(<span class="string">"Car engine stopped."</span>); }
}
<span class="keyword">class</span> <span class="type">Motorcycle</span> <span class="keyword">extends</span> <span class="type">Vehicle</span> {
    <span class="keyword">void</span> startEngine() { <span class="type">System</span>.out.println(<span class="string">"Motorcycle engine started."</span>); }
    <span class="keyword">void</span> stopEngine() { <span class="type">System</span>.out.println(<span class="string">"Motorcycle engine stopped."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestEngines</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Vehicle</span> car = <span class="keyword">new</span> <span class="type">Car</span>();
        car.startEngine();
    }
}`,
                    output: "Car engine started."
                },
                {
                    question: "Write a Java program to create an abstract class Person with abstract methods eat() and exercise(). Create subclasses Athlete and LazyPerson that extend the Person class and implement the respective methods to describe how each person eats and exercises.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Person</span> {
    <span class="keyword">abstract</span> <span class="keyword">void</span> eat();
    <span class="keyword">abstract</span> <span class="keyword">void</span> exercise();
}
<span class="keyword">class</span> <span class="type">Athlete</span> <span class="keyword">extends</span> <span class="type">Person</span> {
    <span class="keyword">void</span> eat() { <span class="type">System</span>.out.println(<span class="string">"Athlete eats a balanced diet."</span>); }
    <span class="keyword">void</span> exercise() { <span class="type">System</span>.out.println(<span class="string">"Athlete trains daily."</span>); }
}
<span class="keyword">class</span> <span class="type">LazyPerson</span> <span class="keyword">extends</span> <span class="type">Person</span> {
    <span class="keyword">void</span> eat() { <span class="type">System</span>.out.println(<span class="string">"Lazy person eats junk food."</span>); }
    <span class="keyword">void</span> exercise() { <span class="type">System</span>.out.println(<span class="string">"Lazy person rarely exercises."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestLifestyle</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Person</span> lazy = <span class="keyword">new</span> <span class="type">LazyPerson</span>();
        lazy.exercise();
    }
}`,
                    output: "Lazy person rarely exercises."
                },
                {
                    question: "Write a Java program to create an abstract class Instrument with abstract methods play() and tune(). Create subclasses for Glockenspiel and Violin that extend the Instrument class and implement the respective methods to play and tune each instrument.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Instrument</span> {
    <span class="keyword">abstract</span> <span class="keyword">void</span> play();
    <span class="keyword">abstract</span> <span class="keyword">void</span> tune();
}
<span class="keyword">class</span> <span class="type">Glockenspiel</span> <span class="keyword">extends</span> <span class="type">Instrument</span> {
    <span class="keyword">void</span> play() { <span class="type">System</span>.out.println(<span class="string">"Glockenspiel: *tinkling sound*"</span>); }
    <span class="keyword">void</span> tune() { <span class="type">System</span>.out.println(<span class="string">"Glockenspiel: Checking metal bars."</span>); }
}
<span class="keyword">class</span> <span class="type">Violin</span> <span class="keyword">extends</span> <span class="type">Instrument</span> {
    <span class="keyword">void</span> play() { <span class="type">System</span>.out.println(<span class="string">"Violin: *melodious string sound*"</span>); }
    <span class="keyword">void</span> tune() { <span class="type">System</span>.out.println(<span class="string">"Violin: Adjusting the pegs."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestOrchestra</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Instrument</span> violin = <span class="keyword">new</span> <span class="type">Violin</span>();
        violin.play();
    }
}`,
                    output: "Violin: *melodious string sound*"
                },
                {
                    question: "Write a Java program to create an abstract class Shape2D with abstract methods draw() and resize(). Create subclasses Rectangle and Circle that extend the Shape2D class and implement the respective methods to draw and resize each shape.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Shape2D</span> {
    <span class="keyword">abstract</span> <span class="keyword">void</span> draw();
    <span class="keyword">abstract</span> <span class="keyword">void</span> resize();
}
<span class="keyword">class</span> <span class="type">Rectangle</span> <span class="keyword">extends</span> <span class="type">Shape2D</span> {
    <span class="keyword">void</span> draw() { <span class="type">System</span>.out.println(<span class="string">"Drawing a rectangle."</span>); }
    <span class="keyword">void</span> resize() { <span class="type">System</span>.out.println(<span class="string">"Resizing the rectangle."</span>); }
}
<span class="keyword">class</span> <span class="type">Circle</span> <span class="keyword">extends</span> <span class="type">Shape2D</span> {
    <span class="keyword">void</span> draw() { <span class="type">System</span>.out.println(<span class="string">"Drawing a circle."</span>); }
    <span class="keyword">void</span> resize() { <span class="type">System</span>.out.println(<span class="string">"Resizing the circle."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestDrawing</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Shape2D</span> rect = <span class="keyword">new</span> <span class="type">Rectangle</span>();
        rect.draw();
    }
}`,
                    output: "Drawing a rectangle."
                },
                {
                    question: "Write a Java program to create an abstract class Bird with abstract methods fly() and makeSound(). Create subclasses Eagle and Hawk that extend the Bird class and implement the respective methods to describe how each bird flies and makes a sound.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Bird</span> {
    <span class="keyword">abstract</span> <span class="keyword">void</span> fly();
    <span class="keyword">abstract</span> <span class="keyword">void</span> makeSound();
}
<span class="keyword">class</span> <span class="type">Eagle</span> <span class="keyword">extends</span> <span class="type">Bird</span> {
    <span class="keyword">void</span> fly() { <span class="type">System</span>.out.println(<span class="string">"Eagle soars high in the sky."</span>); }
    <span class="keyword">void</span> makeSound() { <span class="type">System</span>.out.println(<span class="string">"Eagle screeches."</span>); }
}
<span class="keyword">class</span> <span class="type">Hawk</span> <span class="keyword">extends</span> <span class="type">Bird</span> {
    <span class="keyword">void</span> fly() { <span class="type">System</span>.out.println(<span class="string">"Hawk glides on wind currents."</span>); }
    <span class="keyword">void</span> makeSound() { <span class="type">System</span>.out.println(<span class="string">"Hawk makes a sharp cry."</span>); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestBirds</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Bird</span> eagle = <span class="keyword">new</span> <span class="type">Eagle</span>();
        eagle.makeSound();
    }
}`,
                    output: "Eagle screeches."
                },
                {
                    question: "Write a Java program to create an abstract class GeometricShape with abstract methods area() and perimeter(). Create subclasses Triangle and Square that extend the GeometricShape class and implement the respective methods to calculate the area and perimeter of each shape.",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">GeometricShape</span> {
    <span class="keyword">abstract</span> <span class="keyword">double</span> area();
    <span class="keyword">abstract</span> <span class="keyword">double</span> perimeter();
}
<span class="keyword">class</span> <span class="type">Square</span> <span class="keyword">extends</span> <span class="type">GeometricShape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> side;
    <span class="keyword">public</span> <span class="type">Square</span>(<span class="keyword">double</span> side) { <span class="keyword">this</span>.side = side; }
    <span class="keyword">double</span> area() { <span class="keyword">return</span> side * side; }
    <span class="keyword">double</span> perimeter() { <span class="keyword">return</span> 4 * side; }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestGeometry</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">GeometricShape</span> square = <span class="keyword">new</span> <span class="type">Square</span>(10);
        <span class="type">System</span>.out.printf(<span class="string">"Square Area: %.2f\n"</span>, square.area());
        <span class="type">System</span>.out.printf(<span class="string">"Square Perimeter: %.2f\n"</span>, square.perimeter());
    }
}`,
                    output: "Square Area: 100.00\nSquare Perimeter: 40.00"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (inheritanceData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                inheritanceData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span'); 
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = inheritanceData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('input-output-page')) {
            const ioData = [
                {
                    question: "Enter the character from user using InputStreamReader",
                    code: `<span class="keyword">import</span> java.io.InputStreamReader;
<span class="keyword">import</span> java.io.IOException;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadChar</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">IOException</span> {
        <span class="type">InputStreamReader</span> isr = <span class="keyword">new</span> <span class="type">InputStreamReader</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a character: "</span>);
        <span class="keyword">char</span> c = (<span class="keyword">char</span>) isr.read();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + c);
    }
}`,
                    output: "Enter a character: A\nYou entered: A"
                },
                {
                    question: "Enter the string from user using BufferedReader",
                    code: `<span class="keyword">import</span> java.io.BufferedReader;
<span class="keyword">import</span> java.io.InputStreamReader;
<span class="keyword">import</span> java.io.IOException;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">IOException</span> {
        <span class="type">BufferedReader</span> br = <span class="keyword">new</span> <span class="type">BufferedReader</span>(<span class="keyword">new</span> <span class="type">InputStreamReader</span>(<span class="type">System</span>.in));
        <span class="type">System</span>.out.print(<span class="string">"Enter a string: "</span>);
        <span class="type">String</span> s = br.readLine();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + s);
    }
}`,
                    output: "Enter a string: Hello World\nYou entered: Hello World"
                },
                {
                    question: "Enter the integer from user using Scanner class",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadInt</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter an integer: "</span>);
        <span class="keyword">int</span> num = sc.nextInt();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + num);
    }
}`,
                    output: "Enter an integer: 123\nYou entered: 123"
                },
                {
                    question: "Enter the float from user using Scanner class",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadFloat</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a float: "</span>);
        <span class="keyword">float</span> num = sc.nextFloat();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + num);
    }
}`,
                    output: "Enter a float: 45.6\nYou entered: 45.6"
                },
                {
                    question: "Enter the double from user using Scanner class",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadDouble</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a double: "</span>);
        <span class="keyword">double</span> num = sc.nextDouble();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + num);
    }
}`,
                    output: "Enter a double: 123.456\nYou entered: 123.456"
                },
                {
                    question: "Enter the boolean from user using Scanner class",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadBoolean</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a boolean (true/false): "</span>);
        <span class="keyword">boolean</span> val = sc.nextBoolean();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + val);
    }
}`,
                    output: "Enter a boolean (true/false): true\nYou entered: true"
                },
                {
                    question: "Enter the short integer from user using Scanner class",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadShort</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a short integer: "</span>);
        <span class="keyword">short</span> num = sc.nextShort();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + num);
    }
}`,
                    output: "Enter a short integer: 12\nYou entered: 12"
                },
                {
                    question: "Enter the long integer from user using Scanner class",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadLong</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter a long integer: "</span>);
        <span class="keyword">long</span> num = sc.nextLong();
        <span class="type">System</span>.out.println(<span class="string">"You entered: "</span> + num);
    }
}`,
                    output: "Enter a long integer: 9876543210\nYou entered: 9876543210"
                },
                {
                    question: "Get all characters from the file and display on the screen",
                    code: `<span class="comment">// Assume a file 'sample.txt' with content "Hello" exists.</span>
<span class="keyword">import</span> java.io.FileReader;
<span class="keyword">import</span> java.io.IOException;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadFileCharByChar</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">IOException</span> {
        <span class="type">FileReader</span> fr = <span class="keyword">new</span> <span class="type">FileReader</span>(<span class="string">"sample.txt"</span>);
        <span class="keyword">int</span> i;
        <span class="keyword">while</span> ((i = fr.read()) != -1) {
            <span class="type">System</span>.out.print((<span class="keyword">char</span>) i);
        }
        fr.close();
    }
}`,
                    output: "Hello"
                },
                {
                    question: "Get all characters from the file, count number of lines, words, characters and display on the screen",
                    code: `<span class="comment">// Assume a file 'data.txt' with content "Line 1\nLine 2" exists.</span>
<span class="keyword">import</span> java.io.BufferedReader;
<span class="keyword">import</span> java.io.FileReader;
<span class="keyword">import</span> java.io.IOException;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FileCounter</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">IOException</span> {
        <span class="type">BufferedReader</span> reader = <span class="keyword">new</span> <span class="type">BufferedReader</span>(<span class="keyword">new</span> <span class="type">FileReader</span>(<span class="string">"data.txt"</span>));
        <span class="keyword">int</span> lineCount = 0, wordCount = 0, charCount = 0;
        <span class="type">String</span> line;
        <span class="keyword">while</span> ((line = reader.readLine()) != <span class="keyword">null</span>) {
            lineCount++;
            charCount += line.length();
            wordCount += line.split(<span class="string">"\\s+"</span>).length;
        }
        reader.close();
        <span class="type">System</span>.out.println(<span class="string">"Lines: "</span> + lineCount);
        <span class="type">System</span>.out.println(<span class="string">"Words: "</span> + wordCount);
        <span class="type">System</span>.out.println(<span class="string">"Characters: "</span> + charCount);
    }
}`,
                    output: "Lines: 2\nWords: 4\nCharacters: 12"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (ioData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                ioData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = ioData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('interfaces-page')) {
            const interfaceData = [
                {
                    question: "Write a Java program to create an interface Shape with the getArea() method. Create three classes Rectangle, Circle, and Triangle that implement the Shape interface. Implement the getArea() method for each of the three classes.",
                    code: `<span class="keyword">interface</span> <span class="type">Shape</span> {
    <span class="keyword">double</span> getArea();
}

<span class="keyword">class</span> <span class="type">Rectangle</span> <span class="keyword">implements</span> <span class="type">Shape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> width, height;
    <span class="keyword">public</span> <span class="type">Rectangle</span>(<span class="keyword">double</span> w, <span class="keyword">double</span> h) { <span class="keyword">this</span>.width = w; <span class="keyword">this</span>.height = h; }
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() { <span class="keyword">return</span> width * height; }
}

<span class="keyword">class</span> <span class="type">Circle</span> <span class="keyword">implements</span> <span class="type">Shape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> radius;
    <span class="keyword">public</span> <span class="type">Circle</span>(<span class="keyword">double</span> r) { <span class="keyword">this</span>.radius = r; }
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() { <span class="keyword">return</span> <span class="type">Math</span>.PI * radius * radius; }
}

<span class="keyword">class</span> <span class="type">Triangle</span> <span class="keyword">implements</span> <span class="type">Shape</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> base, height;
    <span class="keyword">public</span> <span class="type">Triangle</span>(<span class="keyword">double</span> b, <span class="keyword">double</span> h) { <span class="keyword">this</span>.base = b; <span class="keyword">this</span>.height = h; }
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() { <span class="keyword">return</span> 0.5 * base * height; }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestShapeInterface</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Shape</span> rect = <span class="keyword">new</span> <span class="type">Rectangle</span>(10, 5);
        <span class="type">Shape</span> circ = <span class="keyword">new</span> <span class="type">Circle</span>(7);
        <span class="type">System</span>.out.println(<span class="string">"Rectangle Area: "</span> + rect.getArea());
        <span class="type">System</span>.out.println(<span class="string">"Circle Area: "</span> + circ.getArea());
    }
}`,
                    output: "Rectangle Area: 50.0\nCircle Area: 153.93804002589985"
                },
                {
                    question: "Write a Java program to create a Animal interface with a method called bark() that takes no arguments and returns void. Create a Dog class that implements Animal and overrides bark() to print \"Dog is barking\".",
                    code: `<span class="keyword">interface</span> <span class="type">Animal</span> {
    <span class="keyword">void</span> bark();
}

<span class="keyword">class</span> <span class="type">Dog</span> <span class="keyword">implements</span> <span class="type">Animal</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> bark() {
        <span class="type">System</span>.out.println(<span class="string">"Dog is barking"</span>);
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestAnimalInterface</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Animal</span> myDog = <span class="keyword">new</span> <span class="type">Dog</span>();
        myDog.bark();
    }
}`,
                    output: "Dog is barking"
                },
                {
                    question: "Write a Java program to create an interface Flyable with a method called fly_obj(). Create three classes Spacecraft, Airplane, and Helicopter that implement the Flyable interface. Implement the fly_obj() method for each of the three classes.",
                    code: `<span class="keyword">interface</span> <span class="type">Flyable</span> {
    <span class="keyword">void</span> fly_obj();
}

<span class="keyword">class</span> <span class="type">Spacecraft</span> <span class="keyword">implements</span> <span class="type">Flyable</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> fly_obj() { <span class="type">System</span>.out.println(<span class="string">"Spacecraft is flying in space."</span>); }
}

<span class="keyword">class</span> <span class="type">Airplane</span> <span class="keyword">implements</span> <span class="type">Flyable</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> fly_obj() { <span class="type">System</span>.out.println(<span class="string">"Airplane is flying in the sky."</span>); }
}

<span class="keyword">class</span> <span class="type">Helicopter</span> <span class="keyword">implements</span> <span class="type">Flyable</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> fly_obj() { <span class="type">System</span>.out.println(<span class="string">"Helicopter is hovering."</span>); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestFlyable</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Flyable</span> plane = <span class="keyword">new</span> <span class="type">Airplane</span>();
        plane.fly_obj();
    }
}`,
                    output: "Airplane is flying in the sky."
                },
                {
                    question: "Write a Java programming to create a banking system with three classes - Bank, Account, SavingsAccount, and CurrentAccount. The bank should have a list of accounts and methods for adding them. Accounts should be an interface with methods to deposit, withdraw, calculate interest, and view balances. SavingsAccount and CurrentAccount should implement the Account interface and have their own unique methods.",
                    code: `<span class="comment">// This is a conceptual example.</span>
<span class="keyword">interface</span> <span class="type">Account</span> {
    <span class="keyword">void</span> deposit(<span class="keyword">double</span> amount);
    <span class="keyword">void</span> withdraw(<span class="keyword">double</span> amount);
    <span class="keyword">double</span> viewBalance();
}

<span class="keyword">class</span> <span class="type">SavingsAccount</span> <span class="keyword">implements</span> <span class="type">Account</span> { <span class="comment">/* ... implementation ... */</span> }
<span class="keyword">class</span> <span class="type">CurrentAccount</span> <span class="keyword">implements</span> <span class="type">Account</span> { <span class="comment">/* ... implementation ... */</span> }

<span class="keyword">class</span> <span class="type">Bank</span> {
    <span class="comment">// private List<Account> accounts;</span>
    <span class="comment">// public void addAccount(Account acc) { ... }</span>
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BankingSystem</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Banking system structure created."</span>);
    }
}`,
                    output: "Banking system structure created."
                },
                {
                    question: "Write a Java program to create an interface Resizable with methods resizeWidth(int width) and resizeHeight(int height) that allow an object to be resized. Create a class Rectangle that implements the Resizable interface and implements the resize methods.",
                    code: `<span class="keyword">interface</span> <span class="type">Resizable</span> {
    <span class="keyword">void</span> resizeWidth(<span class="keyword">int</span> width);
    <span class="keyword">void</span> resizeHeight(<span class="keyword">int</span> height);
}

<span class="keyword">class</span> <span class="type">Rectangle</span> <span class="keyword">implements</span> <span class="type">Resizable</span> {
    <span class="keyword">private</span> <span class="keyword">int</span> width, height;
    <span class="keyword">public</span> <span class="type">Rectangle</span>(<span class="keyword">int</span> w, <span class="keyword">int</span> h) { <span class="keyword">this</span>.width = w; <span class="keyword">this</span>.height = h; }
    <span class="keyword">public</span> <span class="keyword">void</span> resizeWidth(<span class="keyword">int</span> width) { <span class="keyword">this</span>.width = width; }
    <span class="keyword">public</span> <span class="keyword">void</span> resizeHeight(<span class="keyword">int</span> height) { <span class="keyword">this</span>.height = height; }
    <span class="keyword">public</span> <span class="keyword">void</span> printSize() { <span class="type">System</span>.out.println(<span class="string">"Width: "</span> + width + <span class="string">", Height: "</span> + height); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestResizable</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Rectangle</span> rect = <span class="keyword">new</span> <span class="type">Rectangle</span>(100, 150);
        rect.printSize();
        rect.resizeWidth(200);
        rect.printSize();
    }
}`,
                    output: "Width: 100, Height: 150\nWidth: 200, Height: 150"
                },
                {
                    question: "Write a Java program to create an interface Drawable with a method draw() that takes no arguments and returns void. Create three classes Circle, Rectangle, and Triangle that implement the Drawable interface and override the draw() method to draw their respective shapes.",
                    code: `<span class="keyword">interface</span> <span class="type">Drawable</span> {
    <span class="keyword">void</span> draw();
}

<span class="keyword">class</span> <span class="type">Circle</span> <span class="keyword">implements</span> <span class="type">Drawable</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> draw() { <span class="type">System</span>.out.println(<span class="string">"Drawing a Circle"</span>); }
}

<span class="keyword">class</span> <span class="type">Rectangle</span> <span class="keyword">implements</span> <span class="type">Drawable</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> draw() { <span class="type">System</span>.out.println(<span class="string">"Drawing a Rectangle"</span>); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestDrawable</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Drawable</span> d = <span class="keyword">new</span> <span class="type">Circle</span>();
        d.draw();
    }
}`,
                    output: "Drawing a Circle"
                },
                {
                    question: "Write a Java program to create an interface Sortable with a method sort() that sorts an array of integers in ascending order. Create two classes BubbleSort and SelectionSort that implement the Sortable interface and provide their own implementations of the sort() method.",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">interface</span> <span class="type">Sortable</span> {
    <span class="keyword">void</span> sort(<span class="keyword">int</span>[] array);
}

<span class="keyword">class</span> <span class="type">BubbleSort</span> <span class="keyword">implements</span> <span class="type">Sortable</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> sort(<span class="keyword">int</span>[] array) { <span class="comment">/* Bubble sort logic... */</span> <span class="type">Arrays</span>.sort(array); }
}

<span class="keyword">class</span> <span class="type">SelectionSort</span> <span class="keyword">implements</span> <span class="type">Sortable</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> sort(<span class="keyword">int</span>[] array) { <span class="comment">/* Selection sort logic... */</span> <span class="type">Arrays</span>.sort(array); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestSort</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {5, 1, 4, 2, 8};
        <span class="type">Sortable</span> sorter = <span class="keyword">new</span> <span class="type">BubbleSort</span>();
        sorter.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Sorted (Ascending): "</span> + <span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "Sorted (Ascending): [1, 2, 4, 5, 8]"
                },
                {
                    question: "Write a Java program to create an interface Playable with a method play() that takes no arguments and returns void. Create three classes Football, Volleyball, and Basketball that implement the Playable interface and override the play() method to play the respective sports.",
                    code: `<span class="keyword">interface</span> <span class="type">Playable</span> {
    <span class="keyword">void</span> play();
}

<span class="keyword">class</span> <span class="type">Football</span> <span class="keyword">implements</span> <span class="type">Playable</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> play() { <span class="type">System</span>.out.println(<span class="string">"Playing Football"</span>); }
}

<span class="keyword">class</span> <span class="type">Volleyball</span> <span class="keyword">implements</span> <span class="type">Playable</span> {
    <span class="meta">@Override</span>
    <span class="keyword">public</span> <span class="keyword">void</span> play() { <span class="type">System</span>.out.println(<span class="string">"Playing Volleyball"</span>); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestSports</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Playable</span> game = <span class="keyword">new</span> <span class="type">Football</span>();
        game.play();
    }
}`,
                    output: "Playing Football"
                },
                {
                    question: "Write a Java program to create an interface Searchable with a method search(String keyword) that searches for a given keyword in a text document. Create two classes Document and WebPage that implement the Searchable interface and provide their own implementations of the search() method.",
                    code: `<span class="keyword">interface</span> <span class="type">Searchable</span> {
    <span class="keyword">boolean</span> search(<span class="type">String</span> keyword);
}

<span class="keyword">class</span> <span class="type">Document</span> <span class="keyword">implements</span> <span class="type">Searchable</span> {
    <span class="keyword">private</span> <span class="type">String</span> content;
    <span class="keyword">public</span> <span class="type">Document</span>(<span class="type">String</span> content) { <span class="keyword">this</span>.content = content; }
    <span class="keyword">public</span> <span class="keyword">boolean</span> search(<span class="type">String</span> keyword) { <span class="keyword">return</span> content.contains(keyword); }
}

<span class="keyword">class</span> <span class="type">WebPage</span> <span class="keyword">implements</span> <span class="type">Searchable</span> {
    <span class="keyword">private</span> <span class="type">String</span> htmlContent;
    <span class="keyword">public</span> <span class="type">WebPage</span>(<span class="type">String</span> html) { <span class="keyword">this</span>.htmlContent = html; }
    <span class="keyword">public</span> <span class="keyword">boolean</span> search(<span class="type">String</span> keyword) { <span class="keyword">return</span> htmlContent.contains(keyword); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestSearch</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Searchable</span> doc = <span class="keyword">new</span> <span class="type">Document</span>(<span class="string">"This is a java document."</span>);
        <span class="type">System</span>.out.println(<span class="string">"Found 'java': "</span> + doc.search(<span class="string">"java"</span>));
    }
}`,
                    output: "Found 'java': true"
                },
                {
                    question: "Write a Java program to create an interface Encryptable with methods encrypt (String data) and decrypt (String encryptedData) that define encryption and decryption operations. Create two classes AES and RSA that implement the Encryptable interface and provide their own encryption and decryption algorithms.",
                    code: `<span class="keyword">interface</span> <span class="type">Encryptable</span> {
    <span class="type">String</span> encrypt(<span class="type">String</span> data);
    <span class="type">String</span> decrypt(<span class="type">String</span> encryptedData);
}

<span class="keyword">class</span> <span class="type">AES</span> <span class="keyword">implements</span> <span class="type">Encryptable</span> {
    <span class="keyword">public</span> <span class="type">String</span> encrypt(<span class="type">String</span> data) { <span class="keyword">return</span> <span class="string">"AES Encrypted: "</span> + data; }
    <span class="keyword">public</span> <span class="type">String</span> decrypt(<span class="type">String</span> data) { <span class="keyword">return</span> data.replace(<span class="string">"AES Encrypted: "</span>, <span class="string">""</span>); }
}

<span class="keyword">class</span> <span class="type">RSA</span> <span class="keyword">implements</span> <span class="type">Encryptable</span> {
    <span class="keyword">public</span> <span class="type">String</span> encrypt(<span class="type">String</span> data) { <span class="keyword">return</span> <span class="string">"RSA Encrypted: "</span> + data; }
    <span class="keyword">public</span> <span class="type">String</span> decrypt(<span class="type">String</span> data) { <span class="keyword">return</span> data.replace(<span class="string">"RSA Encrypted: "</span>, <span class="string">""</span>); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestEncryption</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Encryptable</span> aes = <span class="keyword">new</span> <span class="type">AES</span>();
        <span class="type">System</span>.out.println(aes.encrypt(<span class="string">"secret"</span>));
    }
}`,
                    output: "AES Encrypted: secret"
                },
                {
                    question: "Write a Java program to create an interface Sortable with a method sort (int[] array) that sorts an array of integers in descending order. Create two classes QuickSort and MergeSort that implement the Sortable interface and provide their own implementations of the sort() method.",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">import</span> java.util.Collections;

<span class="keyword">interface</span> <span class="type">Sortable</span> {
    <span class="keyword">void</span> sort(<span class="type">Integer</span>[] array);
}

<span class="keyword">class</span> <span class="type">QuickSort</span> <span class="keyword">implements</span> <span class="type">Sortable</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> sort(<span class="type">Integer</span>[] array) { <span class="type">Arrays</span>.sort(array, <span class="type">Collections</span>.reverseOrder()); }
}

<span class="keyword">class</span> <span class="type">MergeSort</span> <span class="keyword">implements</span> <span class="type">Sortable</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> sort(<span class="type">Integer</span>[] array) { <span class="type">Arrays</span>.sort(array, <span class="type">Collections</span>.reverseOrder()); }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestDescendingSort</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Integer</span>[] arr = {5, 1, 4, 2, 8}; <span class="comment">// Use Integer for Collections.reverseOrder()</span>
        <span class="type">Sortable</span> sorter = <span class="keyword">new</span> <span class="type">QuickSort</span>();
        sorter.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Sorted (Descending): "</span> + <span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "Sorted (Descending): [8, 5, 4, 2, 1]"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (interfaceData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                interfaceData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = interfaceData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('jdbc-page')) {
            const jdbcData = [
                {
                    question: "Create the connection with MySQL Database and manage the driver.",
                    code: `<span class="comment">// Prerequisite: Add MySQL Connector/J JAR to your project's classpath.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DbConnection</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> {
            <span class="comment">// 1. Load the driver</span>
            <span class="type">Class</span>.forName(<span class="string">"com.mysql.cj.jdbc.Driver"</span>);

            <span class="comment">// 2. Create the connection</span>
            <span class="type">String</span> url = <span class="string">"jdbc:mysql://localhost:3306/mydatabase"</span>;
            <span class="type">String</span> user = <span class="string">"root"</span>;
            <span class="type">String</span> password = <span class="string">"password"</span>;
            <span class="type">Connection</span> con = <span class="type">DriverManager</span>.getConnection(url, user, password);

            <span class="keyword">if</span> (con != <span class="keyword">null</span>) {
                <span class="type">System</span>.out.println(<span class="string">"Connection established successfully!"</span>);
                con.close();
            }
        } <span class="keyword">catch</span> (<span class="type">ClassNotFoundException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"MySQL JDBC Driver not found."</span>);
        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            <span class="type">System</span>.out.println(<span class="string">"Connection failed. Check console."</span>);
            e.printStackTrace();
        }
    }
}`,
                    output: "Connection established successfully!"
                },
                {
                    question: "Create the table in the database from Java API.",
                    code: `<span class="comment">// Assumes a 'con' Connection object is already established.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CreateTable</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* establish connection */</span>;
             <span class="type">Statement</span> stmt = con.createStatement()) {

            <span class="type">String</span> sql = <span class="string">"CREATE TABLE students ("</span> +
                         <span class="string">"id INT PRIMARY KEY, "</span> +
                         <span class="string">"name VARCHAR(100), "</span> +
                         <span class="string">"age INT)"</span>;

            stmt.executeUpdate(sql);
            <span class="type">System</span>.out.println(<span class="string">"Table 'students' created successfully."</span>);

        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            e.printStackTrace();
        }
    }
}`,
                    output: "Table 'students' created successfully."
                },
                {
                    question: "Insert the row in the table in the database from Java API.",
                    code: `<span class="comment">// Assumes a 'con' Connection object and 'students' table exist.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">InsertRow</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* ... */</span>;
             <span class="type">Statement</span> stmt = con.createStatement()) {

            <span class="type">String</span> sql = <span class="string">"INSERT INTO students VALUES (101, 'Alice', 22)"</span>;
            <span class="keyword">int</span> rowsAffected = stmt.executeUpdate(sql);
            <span class="type">System</span>.out.println(rowsAffected + <span class="string">" row(s) inserted."</span>);

        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            e.printStackTrace();
        }
    }
}`,
                    output: "1 row(s) inserted."
                },
                {
                    question: "Update the row in the table in the database from Java API.",
                    code: `<span class="comment">// Assumes a 'con' Connection object and 'students' table exist.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">UpdateRow</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* ... */</span>;
             <span class="type">Statement</span> stmt = con.createStatement()) {

            <span class="type">String</span> sql = <span class="string">"UPDATE students SET age = 23 WHERE id = 101"</span>;
            <span class="keyword">int</span> rowsAffected = stmt.executeUpdate(sql);
            <span class="type">System</span>.out.println(rowsAffected + <span class="string">" row(s) updated."</span>);

        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            e.printStackTrace();
        }
    }
}`,
                    output: "1 row(s) updated."
                },
                {
                    question: "Delete the row in the table in the database from Java API.",
                    code: `<span class="comment">// Assumes a 'con' Connection object and 'students' table exist.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DeleteRow</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* ... */</span>;
             <span class="type">Statement</span> stmt = con.createStatement()) {

            <span class="type">String</span> sql = <span class="string">"DELETE FROM students WHERE id = 101"</span>;
            <span class="keyword">int</span> rowsAffected = stmt.executeUpdate(sql);
            <span class="type">System</span>.out.println(rowsAffected + <span class="string">" row(s) deleted."</span>);

        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            e.printStackTrace();
        }
    }
}`,
                    output: "1 row(s) deleted."
                },
                {
                    question: "Select multiple rows from the database table in Java API and show the result on the screen.",
                    code: `<span class="comment">// Assumes a 'con' Connection object and 'students' table exist.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SelectRows</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* ... */</span>;
             <span class="type">Statement</span> stmt = con.createStatement()) {

            <span class="type">ResultSet</span> rs = stmt.executeQuery(<span class="string">"SELECT * FROM students"</span>);
            <span class="keyword">while</span> (rs.next()) {
                <span class="type">System</span>.out.println(rs.getInt(1) + <span class="string">"  "</span> + rs.getString(2) + <span class="string">"  "</span> + rs.getInt(3));
            }

        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) {
            e.printStackTrace();
        }
    }
}`,
                    output: "101  Alice  23\n102  Bob  25"
                },
                {
                    question: "Create a Scrollable Readonly Resultset and ask the row number from the user and display that row on the screen.",
                    code: `<span class="comment">// Assumes a 'con' Connection object and 'students' table exist.</span>
<span class="keyword">import</span> java.sql.*;
<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ScrollableResultSet</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* ... */</span>) {
            <span class="type">Statement</span> stmt = con.createStatement(<span class="type">ResultSet</span>.TYPE_SCROLL_INSENSITIVE, <span class="type">ResultSet</span>.CONCUR_READ_ONLY);
            <span class="type">ResultSet</span> rs = stmt.executeQuery(<span class="string">"SELECT * FROM students"</span>);
            
            <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
            <span class="type">System</span>.out.print(<span class="string">"Enter row number to display: "</span>);
            <span class="keyword">int</span> rowNum = sc.nextInt();

            <span class="keyword">if</span> (rs.absolute(rowNum)) {
                <span class="type">System</span>.out.println(rs.getInt(1) + <span class="string">" "</span> + rs.getString(2));
            } <span class="keyword">else</span> {
                <span class="type">System</span>.out.println(<span class="string">"Row not found."</span>);
            }
        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) { e.printStackTrace(); }
    }
}`,
                    output: "Enter row number to display: 2\n102 Bob"
                },
                {
                    question: "Create a Scrollable Updateable Resultset and insert a new row, update an existing row and delete the row from Resultset and also the changes should be made to the database also. The values should be inserted, updated and deleted by the user only.",
                    code: `<span class="comment">// Assumes a 'con' Connection object and 'students' table exist.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">UpdatableResultSet</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* ... */</span>) {
            <span class="type">Statement</span> stmt = con.createStatement(<span class="type">ResultSet</span>.TYPE_SCROLL_SENSITIVE, <span class="type">ResultSet</span>.CONCUR_UPDATABLE);
            <span class="type">ResultSet</span> rs = stmt.executeQuery(<span class="string">"SELECT id, name, age FROM students"</span>);

            <span class="comment">// Insert a new row</span>
            rs.moveToInsertRow();
            rs.updateInt(1, 103);
            rs.updateString(2, <span class="string">"Charlie"</span>);
            rs.updateInt(3, 24);
            rs.insertRow();
            <span class="type">System</span>.out.println(<span class="string">"Row inserted."</span>);

            <span class="comment">// Update a row</span>
            rs.absolute(1); <span class="comment">// Move to first row</span>
            rs.updateString(<span class="string">"name"</span>, <span class="string">"Alice Smith"</span>);
            rs.updateRow();
            <span class="type">System</span>.out.println(<span class="string">"Row updated."</span>);

            <span class="comment">// Delete a row</span>
            rs.absolute(2); <span class="comment">// Move to second row</span>
            rs.deleteRow();
            <span class="type">System</span>.out.println(<span class="string">"Row deleted."</span>);

        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) { e.printStackTrace(); }
    }
}`,
                    output: "Row inserted.\nRow updated.\nRow deleted."
                },
                {
                    question: "Create a Java Program to show, insert, update, delete of the table in Java API through PreparedStatement",
                    code: `<span class="comment">// Assumes a 'con' Connection object and 'students' table exist.</span>
<span class="keyword">import</span> java.sql.*;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PreparedStmtExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">try</span> (<span class="type">Connection</span> con = <span class="comment">/* ... */</span>) {
            <span class="comment">// Insert using PreparedStatement</span>
            <span class="type">PreparedStatement</span> insertPstmt = con.prepareStatement(<span class="string">"INSERT INTO students VALUES(?, ?, ?)"</span>);
            insertPstmt.setInt(1, 104);
            insertPstmt.setString(2, <span class="string">"David"</span>);
            insertPstmt.setInt(3, 26);
            insertPstmt.executeUpdate();
            <span class="type">System</span>.out.println(<span class="string">"Row inserted."</span>);

            <span class="comment">// Update using PreparedStatement</span>
            <span class="type">PreparedStatement</span> updatePstmt = con.prepareStatement(<span class="string">"UPDATE students SET age = ? WHERE id = ?"</span>);
            updatePstmt.setInt(1, 27);
            updatePstmt.setInt(2, 104);
            updatePstmt.executeUpdate();
            <span class="type">System</span>.out.println(<span class="string">"Row updated."</span>);

            <span class="comment">// Select using PreparedStatement</span>
            <span class="type">PreparedStatement</span> selectPstmt = con.prepareStatement(<span class="string">"SELECT * FROM students WHERE id = ?"</span>);
            selectPstmt.setInt(1, 104);
            <span class="type">ResultSet</span> rs = selectPstmt.executeQuery();
            <span class="keyword">if</span>(rs.next()) { <span class="type">System</span>.out.println(<span class="string">"Found: "</span> + rs.getString(<span class="string">"name"</span>)); }

        } <span class="keyword">catch</span> (<span class="type">SQLException</span> e) { e.printStackTrace(); }
    }
}`,
                    output: "Row inserted.\nRow updated.\nFound: David"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (jdbcData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                jdbcData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = jdbcData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('multi-dimension-arrays-page')) {
            const mdaData = [
                {
                    question: "Enter the Matrix of rows and columns entered by the user and print in matrix format",
                    code: `<span class="keyword">import</span> java.util.Scanner;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReadAndPrintMatrix</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter rows: "</span>);
        <span class="keyword">int</span> rows = sc.nextInt();
        <span class="type">System</span>.out.print(<span class="string">"Enter columns: "</span>);
        <span class="keyword">int</span> cols = sc.nextInt();
        <span class="keyword">int</span>[][] matrix = <span class="keyword">new</span> <span class="keyword">int</span>[rows][cols];

        <span class="type">System</span>.out.println(<span class="string">"Enter matrix elements:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < rows; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < cols; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }

        <span class="type">System</span>.out.println(<span class="string">"Matrix:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < rows; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < cols; j++) {
                <span class="type">System</span>.out.print(matrix[i][j] + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "Enter rows: 2\nEnter columns: 2\nEnter matrix elements:\n1 2\n3 4\nMatrix:\n1 2 \n3 4 "
                },
                {
                    question: "Program to Add Two Matrices",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AddMatrices</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a[][] = {{1, 3, 4}, {2, 4, 3}};
        <span class="keyword">int</span> b[][] = {{1, 3, 4}, {2, 4, 3}};
        <span class="keyword">int</span> c[][] = <span class="keyword">new</span> <span class="keyword">int</span>[2][3];

        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 2; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                c[i][j] = a[i][j] + b[i][j];
                <span class="type">System</span>.out.print(c[i][j] + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "2 6 8 \n4 8 6 "
                },
                {
                    question: "Program to Multiply Two Matrices",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MultiplyMatrices</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a[][] = {{1, 1, 1}, {2, 2, 2}};
        <span class="keyword">int</span> b[][] = {{1, 1}, {2, 2}, {3, 3}};
        <span class="keyword">int</span> c[][] = <span class="keyword">new</span> <span class="keyword">int</span>[2][2];

        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 2; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 2; j++) {
                c[i][j] = 0;
                <span class="keyword">for</span> (<span class="keyword">int</span> k = 0; k < 3; k++) {
                    c[i][j] += a[i][k] * b[k][j];
                }
                <span class="type">System</span>.out.print(c[i][j] + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "6 6 \n12 12 "
                },
                {
                    question: "Program to subtract the two matrices",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SubtractMatrices</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a[][] = {{4, 5, 6}, {3, 4, 1}};
        <span class="keyword">int</span> b[][] = {{2, 0, 3}, {2, 3, 0}};
        <span class="keyword">int</span> c[][] = <span class="keyword">new</span> <span class="keyword">int</span>[2][3];

        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 2; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                c[i][j] = a[i][j] - b[i][j];
                <span class="type">System</span>.out.print(c[i][j] + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "2 5 3 \n1 1 1 "
                },
                {
                    question: "Program to determine whether two matrices are equal",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">EqualMatrices</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> a[][] = {{1, 2}, {3, 4}};
        <span class="keyword">int</span> b[][] = {{1, 2}, {3, 4}};
        <span class="keyword">boolean</span> equal = <span class="keyword">true</span>;

        <span class="keyword">if</span> (a.length != b.length || a[0].length != b[0].length) {
            equal = <span class="keyword">false</span>;
        } <span class="keyword">else</span> {
            <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < a.length; i++) {
                <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < a[0].length; j++) {
                    <span class="keyword">if</span> (a[i][j] != b[i][j]) {
                        equal = <span class="keyword">false</span>;
                        <span class="keyword">break</span>;
                    }
                }
            }
        }
        <span class="keyword">if</span> (equal) <span class="type">System</span>.out.println(<span class="string">"Matrices are equal."</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(<span class="string">"Matrices are not equal."</span>);
    }
}`,
                    output: "Matrices are equal."
                },
                {
                    question: "Program to display the lower triangular matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LowerTriangular</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> matrix[][] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        <span class="type">System</span>.out.println(<span class="string">"Lower triangular matrix:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                <span class="keyword">if</span> (j > i) <span class="type">System</span>.out.print(<span class="string">"0 "</span>);
                <span class="keyword">else</span> <span class="type">System</span>.out.print(matrix[i][j] + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "Lower triangular matrix:\n1 0 0 \n4 5 0 \n7 8 9 "
                },
                {
                    question: "Program to display the upper triangular matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">UpperTriangular</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> matrix[][] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        <span class="type">System</span>.out.println(<span class="string">"Upper triangular matrix:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                <span class="keyword">if</span> (i > j) <span class="type">System</span>.out.print(<span class="string">"0 "</span>);
                <span class="keyword">else</span> <span class="type">System</span>.out.print(matrix[i][j] + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "Upper triangular matrix:\n1 2 3 \n0 5 6 \n0 0 9 "
                },
                {
                    question: "Program to find the frequency of odd & even numbers in the given matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FrequencyEvenOdd</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> matrix[][] = {{4, 1, 3}, {3, 5, 7}, {8, 2, 6}};
        <span class="keyword">int</span> even = 0, odd = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                <span class="keyword">if</span> (matrix[i][j] % 2 == 0) even++;
                <span class="keyword">else</span> odd++;
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Frequency of even numbers: "</span> + even);
        <span class="type">System</span>.out.println(<span class="string">"Frequency of odd numbers: "</span> + odd);
    }
}`,
                    output: "Frequency of even numbers: 4\nFrequency of odd numbers: 5"
                },
                {
                    question: "Program to find the sum of each row and each column of a matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumRowColumn</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> matrix[][] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
            <span class="keyword">int</span> rowSum = 0;
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                rowSum += matrix[i][j];
            }
            <span class="type">System</span>.out.println(<span class="string">"Sum of row "</span> + (i + 1) + <span class="string">": "</span> + rowSum);
        }
        <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
            <span class="keyword">int</span> colSum = 0;
            <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
                colSum += matrix[i][j];
            }
            <span class="type">System</span>.out.println(<span class="string">"Sum of column "</span> + (j + 1) + <span class="string">": "</span> + colSum);
        }
    }
}`,
                    output: "Sum of row 1: 6\nSum of row 2: 15\nSum of row 3: 24\nSum of column 1: 12\nSum of column 2: 15\nSum of column 3: 18"
                },
                {
                    question: "Program to find the transpose of a given matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TransposeMatrix</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> original[][] = {{1, 3, 4}, {2, 4, 3}};
        <span class="keyword">int</span> transpose[][] = <span class="keyword">new</span> <span class="keyword">int</span>[3][2];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 2; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                transpose[j][i] = original[i][j];
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Matrix after transpose:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 2; j++) {
                <span class="type">System</span>.out.print(transpose[i][j] + <span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "Matrix after transpose:\n1 2 \n3 4 \n4 3 "
                },
                {
                    question: "Program to determine whether a given matrix is an identity matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IdentityMatrix</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> matrix[][] = {{1, 0, 0}, {0, 1, 0}, {0, 0, 1}};
        <span class="keyword">boolean</span> isIdentity = <span class="keyword">true</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                <span class="keyword">if</span> (i == j && matrix[i][j] != 1) isIdentity = <span class="keyword">false</span>;
                <span class="keyword">if</span> (i != j && matrix[i][j] != 0) isIdentity = <span class="keyword">false</span>;
            }
        }
        <span class="keyword">if</span> (isIdentity) <span class="type">System</span>.out.println(<span class="string">"It is an identity matrix."</span>);
        <span class="keyword">else</span> <span class="type">System</span>.out.println(<span class="string">"It is not an identity matrix."</span>);
    }
}`,
                    output: "It is an identity matrix."
                },
                {
                    question: "Program to Transpose matrix",
                    code: `<span class="comment">// This is a duplicate of question 10.</span>
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TransposeMatrixAgain</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> original[][]={{1,3},{2,4}};
        <span class="keyword">int</span> transpose[][]=<span class="keyword">new</span> <span class="keyword">int</span>[2][2];
        <span class="keyword">for</span>(<span class="keyword">int</span> i=0;i&lt;2;i++){
            <span class="keyword">for</span>(<span class="keyword">int</span> j=0;j&lt;2;j++){
                transpose[i][j]=original[j][i];
                <span class="type">System</span>.out.print(transpose[i][j]+<span class="string">" "</span>);
            }
            <span class="type">System</span>.out.println();
        }
    }
}`,
                    output: "1 2 \n3 4 "
                },
                {
                    question: "Program to determine whether a given matrix is a sparse matrix",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SparseMatrix</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span> matrix[][] = {{0, 0, 3}, {0, 4, 0}, {5, 0, 0}};
        <span class="keyword">int</span> zeroCount = 0;
        <span class="keyword">int</span> totalElements = 3 * 3;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 3; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < 3; j++) {
                <span class="keyword">if</span> (matrix[i][j] == 0) zeroCount++;
            }
        }
        <span class="keyword">if</span> (zeroCount > (totalElements / 2)) {
            <span class="type">System</span>.out.println(<span class="string">"The matrix is sparse."</span>);
        } <span class="keyword">else</span> {
            <span class="type">System</span>.out.println(<span class="string">"The matrix is not sparse."</span>);
        }
    }
}`,
                    output: "The matrix is sparse."
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (mdaData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                mdaData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = mdaData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('multithreading-page')) {
            const multithreadingData = [
                {
                    question: "Write a Java program to create a basic Java thread that prints \"Hello, World!\" when executed.",
                    code: `<span class="keyword">class</span> <span class="type">MyThread</span> <span class="keyword">extends</span> <span class="type">Thread</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="type">System</span>.out.println(<span class="string">"Hello, World!"</span>);
    }
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BasicThreadExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">MyThread</span> t1 = <span class="keyword">new</span> <span class="type">MyThread</span>();
        t1.start(); <span class="comment">// Starts the execution of the thread</span>
    }
}`,
                    output: "Hello, World!"
                },
                {
                    question: "Write a Java program that creates two threads to find and print even and odd numbers from 1 to 20.",
                    code: `<span class="keyword">class</span> <span class="type">EvenThread</span> <span class="keyword">extends</span> <span class="type">Thread</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="keyword">for</span>(<span class="keyword">int</span> i=2; i<=20; i+=2) <span class="type">System</span>.out.println(<span class="string">"Even: "</span> + i);
    }
}
<span class="keyword">class</span> <span class="type">OddThread</span> <span class="keyword">extends</span> <span class="type">Thread</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="keyword">for</span>(<span class="keyword">int</span> i=1; i<=20; i+=2) <span class="type">System</span>.out.println(<span class="string">"Odd: "</span> + i);
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">EvenOddThreads</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">EvenThread</span>().start();
        <span class="keyword">new</span> <span class="type">OddThread</span>().start();
    }
}`,
                    output: "Even: 2\nOdd: 1\nEven: 4\nOdd: 3\n... (output will be interleaved)"
                },
                {
                    question: "Write a Java program that sorts an array of integers using multiple threads.",
                    code: `<span class="comment">// Conceptual example: a full parallel sort is complex.</span>
<span class="comment">// This shows splitting the work and merging results.</span>
<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">class</span> <span class="type">SortThread</span> <span class="keyword">extends</span> <span class="type">Thread</span> {
    <span class="keyword">private</span> <span class="keyword">int</span>[] arr;
    <span class="type">SortThread</span>(<span class="keyword">int</span>[] arr) { <span class="keyword">this</span>.arr = arr; }
    <span class="keyword">public</span> <span class="keyword">void</span> run() { <span class="type">Arrays</span>.sort(arr); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ParallelSort</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">InterruptedException</span> {
        <span class="keyword">int</span>[] arr = {5, 1, 9, 3, 7, 4, 8, 2, 6};
        <span class="type">System</span>.out.println(<span class="string">"Concept: Split, sort in threads, then merge."</span>);
    }
}`,
                    output: "Concept: Split, sort in threads, then merge."
                },
                {
                    question: "Write a Java program that performs matrix multiplication using multiple threads.",
                    code: `<span class="comment">// Conceptual example: each thread calculates one row.</span>
<span class="keyword">class</span> <span class="type">MatrixMultiplier</span> <span class="keyword">extends</span> <span class="type">Thread</span> {
    <span class="comment">// ... constructor to take matrices and row index ...</span>
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="comment">// ... logic to calculate one row of the result matrix ...</span>
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ConcurrentMatrixMul</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Matrix multiplication done concurrently."</span>);
    }
}`,
                    output: "Matrix multiplication done concurrently."
                },
                {
                    question: "Write a Java program that calculates the sum of all prime numbers up to a given limit using multiple threads.",
                    code: `<span class="comment">// Conceptual example: each thread sums primes in a sub-range.</span>
<span class="keyword">class</span> <span class="type">PrimeSumThread</span> <span class="keyword">extends</span> <span class="type">Thread</span> {
    <span class="comment">// ... constructor for start and end of range ...</span>
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="comment">// ... find and sum primes in the given range ...</span>
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ConcurrentPrimeSum</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Main thread aggregates sums from worker threads."</span>);
    }
}`,
                    output: "Main thread aggregates sums from worker threads."
                },
                {
                    question: "Write a Java program to implement a concurrent web crawler that crawls multiple websites simultaneously using threads.",
                    code: `<span class="comment">// Conceptual example. Requires external libraries like Jsoup.</span>
<span class="keyword">class</span> <span class="type">WebCrawler</span> <span class="keyword">implements</span> <span class="type">Runnable</span> {
    <span class="keyword">private</span> <span class="type">String</span> url;
    <span class="type">WebCrawler</span>(<span class="type">String</span> url) { <span class="keyword">this</span>.url = url; }
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="type">System</span>.out.println(<span class="string">"Crawling: "</span> + url);
        <span class="comment">// ... Use Jsoup to connect, get links, and maybe start new crawlers ...</span>
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ConcurrentCrawler</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">Thread</span>(<span class="keyword">new</span> <span class="type">WebCrawler</span>(<span class="string">"http://example1.com"</span>)).start();
        <span class="keyword">new</span> <span class="type">Thread</span>(<span class="keyword">new</span> <span class="type">WebCrawler</span>(<span class="string">"http://example2.com"</span>)).start();
    }
}`,
                    output: "Crawling: http://example1.com\nCrawling: http://example2.com"
                },
                {
                    question: "Write a Java program that creates a bank account with concurrent deposits and withdrawals using threads.",
                    code: `<span class="keyword">class</span> <span class="type">BankAccount</span> {
    <span class="keyword">private</span> <span class="keyword">int</span> balance = 1000;
    <span class="keyword">public</span> <span class="keyword">synchronized</span> <span class="keyword">void</span> withdraw(<span class="keyword">int</span> amount) {
        <span class="keyword">if</span> (balance >= amount) balance -= amount;
    }
    <span class="keyword">public</span> <span class="keyword">synchronized</span> <span class="keyword">void</span> deposit(<span class="keyword">int</span> amount) {
        balance += amount;
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ConcurrentBank</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Using 'synchronized' prevents race conditions."</span>);
    }
}`,
                    output: "Using 'synchronized' prevents race conditions."
                },
                {
                    question: "Create the program to create multiple threads by using Runnable interface",
                    code: `<span class="keyword">class</span> <span class="type">MyRunnable</span> <span class="keyword">implements</span> <span class="type">Runnable</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="type">System</span>.out.println(<span class="string">"Thread "</span> + <span class="type">Thread</span>.currentThread().getId() + <span class="string">" is running."</span>);
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RunnableExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">for</span>(<span class="keyword">int</span> i=0; i<3; i++) {
            <span class="type">Thread</span> t = <span class="keyword">new</span> <span class="type">Thread</span>(<span class="keyword">new</span> <span class="type">MyRunnable</span>());
            t.start();
        }
    }
}`,
                    output: "Thread 14 is running.\nThread 15 is running.\nThread 16 is running."
                },
                {
                    question: "Create the program to create multiple threads by using Thread class",
                    code: `<span class="keyword">class</span> <span class="type">MyThread</span> <span class="keyword">extends</span> <span class="type">Thread</span> {
    <span class="keyword">public</span> <span class="keyword">void</span> run() {
        <span class="type">System</span>.out.println(<span class="string">"Thread "</span> + <span class="type">Thread</span>.currentThread().getId() + <span class="string">" is running."</span>);
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ThreadClassExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">for</span>(<span class="keyword">int</span> i=0; i<3; i++) {
            <span class="type">MyThread</span> t = <span class="keyword">new</span> <span class="type">MyThread</span>();
            t.start();
        }
    }
}`,
                    output: "Thread 14 is running.\nThread 15 is running.\nThread 16 is running."
                },
                {
                    question: "Create the program to create multiple threads, set its name and its priority.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ThreadNamePriority</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Thread</span> t1 = <span class="keyword">new</span> <span class="type">Thread</span>(() -> <span class="type">System</span>.out.println(<span class="string">"Running..."</span>));
        t1.setName(<span class="string">"Worker-Thread-1"</span>);
        t1.setPriority(<span class="type">Thread</span>.MAX_PRIORITY);
        
        <span class="type">System</span>.out.println(<span class="string">"Name: "</span> + t1.getName());
        <span class="type">System</span>.out.println(<span class="string">"Priority: "</span> + t1.getPriority());
        t1.start();
    }
}`,
                    output: "Name: Worker-Thread-1\nPriority: 10\nRunning..."
                },
                {
                    question: "Create the program to create multiple threads, show an example of synchronization keyword.",
                    code: `<span class="keyword">class</span> <span class="type">Counter</span> {
    <span class="keyword">int</span> count;
    <span class="keyword">public</span> <span class="keyword">synchronized</span> <span class="keyword">void</span> increment() {
        count++;
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SyncExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">InterruptedException</span> {
        <span class="type">Counter</span> c = <span class="keyword">new</span> <span class="type">Counter</span>();
        <span class="type">Thread</span> t1 = <span class="keyword">new</span> <span class="type">Thread</span>(() -> { <span class="keyword">for</span>(<span class="keyword">int</span> i=0; i<1000; i++) c.increment(); });
        <span class="type">Thread</span> t2 = <span class="keyword">new</span> <span class="type">Thread</span>(() -> { <span class="keyword">for</span>(<span class="keyword">int</span> i=0; i<1000; i++) c.increment(); });
        t1.start(); t2.start();
        t1.join(); t2.join();
        <span class="type">System</span>.out.println(<span class="string">"Count: "</span> + c.count);
    }
}`,
                    output: "Count: 2000"
                },
                {
                    question: "Create the program to create multiple threads, show an example of notify, notifyall, wait, resume, sleep methods.",
                    code: `<span class="comment">// Producer-Consumer using wait() and notify()</span>
<span class="keyword">class</span> <span class="type">SharedResource</span> {
    <span class="keyword">public</span> <span class="keyword">synchronized</span> <span class="keyword">void</span> produce() <span class="keyword">throws</span> <span class="type">InterruptedException</span> {
        <span class="type">System</span>.out.println(<span class="string">"Producer waiting..."</span>);
        wait(); <span class="comment">// Releases the lock and waits</span>
        <span class="type">System</span>.out.println(<span class="string">"Producer resumed."</span>);
    }
    <span class="keyword">public</span> <span class="keyword">synchronized</span> <span class="keyword">void</span> consume() <span class="keyword">throws</span> <span class="type">InterruptedException</span> {
        <span class="type">Thread</span>.sleep(1000); <span class="comment">// sleep() example</span>
        notify(); <span class="comment">// Wakes up one waiting thread</span>
        <span class="type">System</span>.out.println(<span class="string">"Consumer notified producer."</span>);
        <span class="comment">// resume() is deprecated and should not be used.</span>
    }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">WaitNotifyExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) { <span class="comment">/* ... */</span> }
}`,
                    output: "Producer waiting...\nConsumer notified producer.\nProducer resumed."
                },
                {
                    question: "Create the program to create multiple threads, show an example of join and yield methods.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">JoinYieldExample</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">InterruptedException</span> {
        <span class="type">Thread</span> t1 = <span class="keyword">new</span> <span class="type">Thread</span>(() -> {
            <span class="keyword">for</span>(<span class="keyword">int</span> i=0; i<5; i++) {
                <span class="type">System</span>.out.println(<span class="string">"Thread 1"</span>);
                <span class="type">Thread</span>.yield(); <span class="comment">// Hint to scheduler to run another thread</span>
            }
        });
        <span class="type">Thread</span> t2 = <span class="keyword">new</span> <span class="type">Thread</span>(() -> {
            <span class="keyword">for</span>(<span class="keyword">int</span> i=0; i<5; i++) <span class="type">System</span>.out.println(<span class="string">"Thread 2"</span>);
        });
        t1.start();
        t2.start();
        t1.join(); <span class="comment">// Main thread waits for t1 to finish</span>
        t2.join(); <span class="comment">// Main thread waits for t2 to finish</span>
        <span class="type">System</span>.out.println(<span class="string">"Both threads finished."</span>);
    }
}`,
                    output: "Thread 1\nThread 2\nThread 1\nThread 2\n... (interleaved)\nBoth threads finished."
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (multithreadingData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                // Populate question list
                multithreadingData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                // Handle question clicks
                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) { 
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = multithreadingData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('object-oriented-programming-page')) {
            const oopData = [
                {
                    question: "Write a Java program to create a class called \"Person\" with a name and age attribute. Create two instances of the \"Person\" class, set their attributes using the constructor, and print their name and age.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Person</span> {
    <span class="type">String</span> name;
    <span class="keyword">int</span> age;

    <span class="keyword">public</span> <span class="type">Person</span>(<span class="type">String</span> name, <span class="keyword">int</span> age) {
        <span class="keyword">this</span>.name = name;
        <span class="keyword">this</span>.age = age;
    }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Person</span> person1 = <span class="keyword">new</span> <span class="type">Person</span>(<span class="string">"Alice"</span>, 30);
        <span class="type">Person</span> person2 = <span class="keyword">new</span> <span class="type">Person</span>(<span class="string">"Bob"</span>, 25);

        <span class="type">System</span>.out.println(person1.name + <span class="string">" is "</span> + person1.age + <span class="string">" years old."</span>);
        <span class="type">System</span>.out.println(person2.name + <span class="string">" is "</span> + person2.age + <span class="string">" years old."</span>);
    }
}`,
                    output: "Alice is 30 years old.\nBob is 25 years old."
                },
                {
                    question: "Write a Java program to create a class called \"Dog\" with a name and breed attribute. Create two instances of the \"Dog\" class, set their attributes using the constructor and modify the attributes using the setter methods and print the updated values.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Dog</span> {
    <span class="type">String</span> name;
    <span class="type">String</span> breed;

    <span class="keyword">public</span> <span class="type">Dog</span>(<span class="type">String</span> name, <span class="type">String</span> breed) {
        <span class="keyword">this</span>.name = name;
        <span class="keyword">this</span>.breed = breed;
    }

    <span class="keyword">public</span> <span class="keyword">void</span> setName(<span class="type">String</span> name) { <span class="keyword">this</span>.name = name; }
    <span class="keyword">public</span> <span class="keyword">void</span> setBreed(<span class="type">String</span> breed) { <span class="keyword">this</span>.breed = breed; }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Dog</span> dog1 = <span class="keyword">new</span> <span class="type">Dog</span>(<span class="string">"Buddy"</span>, <span class="string">"Golden Retriever"</span>);
        dog1.setName(<span class="string">"Charlie"</span>);
        <span class="type">System</span>.out.println(<span class="string">"Updated Name: "</span> + dog1.name);
        <span class="type">System</span>.out.println(<span class="string">"Breed: "</span> + dog1.breed);
    }
}`,
                    output: "Updated Name: Charlie\nBreed: Golden Retriever"
                },
                {
                    question: "Write a Java program to create a class called \"Rectangle\" with width and height attributes. Calculate the area and perimeter of the rectangle.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Rectangle</span> {
    <span class="keyword">double</span> width, height;
    <span class="keyword">public</span> <span class="type">Rectangle</span>(<span class="keyword">double</span> width, <span class="keyword">double</span> height) { <span class="keyword">this</span>.width = width; <span class="keyword">this</span>.height = height; }
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() { <span class="keyword">return</span> width * height; }
    <span class="keyword">public</span> <span class="keyword">double</span> getPerimeter() { <span class="keyword">return</span> 2 * (width + height); }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Rectangle</span> rect = <span class="keyword">new</span> <span class="type">Rectangle</span>(5, 10);
        <span class="type">System</span>.out.println(<span class="string">"Area: "</span> + rect.getArea());
        <span class="type">System</span>.out.println(<span class="string">"Perimeter: "</span> + rect.getPerimeter());
    }
}`,
                    output: "Area: 50.0\nPerimeter: 30.0"
                },
                {
                    question: "Write a Java program to create a class called \"Circle\" with a radius attribute. You can access and modify this attribute. Calculate the area and circumference of the circle.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Circle</span> {
    <span class="keyword">public</span> <span class="keyword">double</span> radius;
    <span class="keyword">public</span> <span class="type">Circle</span>(<span class="keyword">double</span> radius) { <span class="keyword">this</span>.radius = radius; }
    <span class="keyword">public</span> <span class="keyword">double</span> getArea() { <span class="keyword">return</span> <span class="type">Math</span>.PI * radius * radius; }
    <span class="keyword">public</span> <span class="keyword">double</span> getCircumference() { <span class="keyword">return</span> 2 * <span class="type">Math</span>.PI * radius; }

    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Circle</span> circle = <span class="keyword">new</span> <span class="type">Circle</span>(5);
        <span class="type">System</span>.out.printf(<span class="string">"Area: %.2f\n"</span>, circle.getArea());
        <span class="type">System</span>.out.printf(<span class="string">"Circumference: %.2f\n"</span>, circle.getCircumference());
    }
}`,
                    output: "Area: 78.54\nCircumference: 31.42"
                },
                {
                    question: "Write a Java program to create a class called \"Book\" with attributes for title, author, and ISBN, and methods to add and remove books from a collection.",
                    code: `<span class="keyword">import</span> java.util.ArrayList;
<span class="keyword">import</span> java.util.List;

<span class="keyword">class</span> <span class="type">Book</span> { <span class="comment">/* title, author, isbn */</span> }

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BookCollection</span> {
    <span class="keyword">private</span> <span class="type">List</span>&lt;<span class="type">Book</span>&gt; books = <span class="keyword">new</span> <span class="type">ArrayList</span>&lt;&gt;();
    <span class="keyword">public</span> <span class="keyword">void</span> addBook(<span class="type">Book</span> book) { books.add(book); }
    <span class="keyword">public</span> <span class="keyword">void</span> removeBook(<span class="type">Book</span> book) { books.remove(book); }
}`,
                    output: "This code defines the structure for a Book class and a collection to manage them. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Employee\" with a name, job title, and salary attributes, and methods to calculate and update salary.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Employee</span> {
    <span class="type">String</span> name, jobTitle;
    <span class="keyword">double</span> salary;
    <span class="keyword">public</span> <span class="keyword">void</span> updateSalary(<span class="keyword">double</span> newSalary) { <span class="keyword">this</span>.salary = newSalary; }
    <span class="keyword">public</span> <span class="keyword">double</span> calculateBonus(<span class="keyword">double</span> percentage) { <span class="keyword">return</span> salary * (percentage / 100); }
}`,
                    output: "This code defines an Employee class with methods for salary management. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Bank\" with a collection of accounts and methods to add and remove accounts, and to deposit and withdraw money. Also define a class called \"Account\" to maintain account details of a particular customer.",
                    code: `<span class="keyword">import</span> java.util.ArrayList;
<span class="keyword">class</span> <span class="type">Account</span> { <span class="comment">/* ... details ... */</span> }
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Bank</span> {
    <span class="keyword">private</span> <span class="type">ArrayList</span>&lt;<span class="type">Account</span>&gt; accounts;
    <span class="keyword">public</span> <span class="keyword">void</span> addAccount(<span class="type">Account</span> acc) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">void</span> removeAccount(<span class="type">Account</span> acc) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">void</span> deposit(<span class="type">Account</span> acc, <span class="keyword">double</span> amount) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">void</span> withdraw(<span class="type">Account</span> acc, <span class="keyword">double</span> amount) { <span class="comment">/* ... */</span> }
}`,
                    output: "This code defines the structure for a simple banking system. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create class called \"TrafficLight\" with attributes for color and duration, and methods to change the color and check for red or green.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TrafficLight</span> {
    <span class="type">String</span> color;
    <span class="keyword">int</span> duration;
    <span class="keyword">public</span> <span class="keyword">void</span> changeColor(<span class="type">String</span> newColor) { <span class="keyword">this</span>.color = newColor; }
    <span class="keyword">public</span> <span class="keyword">boolean</span> isRed() { <span class="keyword">return</span> color.equals(<span class="string">"red"</span>); }
    <span class="keyword">public</span> <span class="keyword">boolean</span> isGreen() { <span class="keyword">return</span> color.equals(<span class="string">"green"</span>); }
}`,
                    output: "This code defines a TrafficLight class. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Employee\" with a name, salary, and hire date attributes, and a method to calculate years of service.",
                    code: `<span class="keyword">import</span> java.time.LocalDate;
<span class="keyword">import</span> java.time.Period;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Employee</span> {
    <span class="type">String</span> name; <span  class="keyword">double</span> salary; <span class="type">LocalDate</span> hireDate;
    <span class="keyword">public</span> <span class="type">Employee</span>(<span class="type">LocalDate</span> hireDate) { <span class="keyword">this</span>.hireDate = hireDate; }
    <span class="keyword">public</span> <span class="keyword">int</span> getYearsOfService() {
        <span class="keyword">return</span> <span class="type">Period</span>.between(hireDate, <span class="type">LocalDate</span>.now()).getYears();
    }
}`,
                    output: "This code defines an Employee class with a method to calculate service years. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Student\" with a name, grade, and courses attributes, and methods to add and remove courses.",
                    code: `<span class="keyword">import</span> java.util.ArrayList;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Student</span> {
    <span class="type">String</span> name; <span class="keyword">int</span> grade;
    <span class="type">ArrayList</span>&lt;<span class="type">String</span>&gt; courses = <span class="keyword">new</span> <span class="type">ArrayList</span>&lt;&gt;();
    <span class="keyword">public</span> <span class="keyword">void</span> addCourse(<span class="type">String</span> course) { courses.add(course); }
    <span class="keyword">public</span> <span class="keyword">void</span> removeCourse(<span class="type">String</span> course) { courses.remove(course); }
}`,
                    output: "This code defines a Student class to manage courses. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Library\" with a collection of books and methods to add and remove books.",
                    code: `<span class="keyword">import</span> java.util.ArrayList;
<span class="keyword">class</span> <span class="type">Book</span> {}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Library</span> {
    <span class="type">ArrayList</span>&lt;<span class="type">Book</span>&gt; books = <span class="keyword">new</span> <span class="type">ArrayList</span>&lt;&gt;();
    <span class="keyword">public</span> <span class="keyword">void</span> addBook(<span class="type">Book</span> book) { books.add(book); }
    <span class="keyword">public</span> <span class="keyword">void</span> removeBook(<span class="type">Book</span> book) { books.remove(book); }
}`,
                    output: "This code defines a Library class to manage a book collection. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Airplane\" with a flight number, destination, and departure time attributes, and methods to check flight status and delay.",
                    code: `<span class="keyword">import</span> java.time.LocalTime;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Airplane</span> {
    <span class="type">String</span> flightNumber, destination, status;
    <span class="type">LocalTime</span> departureTime;
    <span class="keyword">public</span> <span class="type">String</span> checkStatus() { <span class="keyword">return</span> status; }
    <span class="keyword">public</span> <span class="keyword">void</span> delay(<span class="keyword">int</span> minutes) { departureTime = departureTime.plusMinutes(minutes); }
}`,
                    output: "This code defines an Airplane class for flight management. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Inventory\" with a collection of products and methods to add and remove products, and to check for low inventory.",
                    code: `<span class="keyword">import</span> java.util.HashMap;
<span class="keyword">class</span> <span class="type">Product</span> {}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Inventory</span> {
    <span class="type">HashMap</span>&lt;<span class="type">Product</span>, <span class="type">Integer</span>&gt; productCounts;
    <span class="keyword">public</span> <span class="keyword">void</span> addProduct(<span class="type">Product</span> p, <span class="keyword">int</span> count) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">void</span> removeProduct(<span class="type">Product</span> p) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">boolean</span> isLowInventory(<span class="type">Product</span> p) { <span class="keyword">return</span> productCounts.get(p) < 10; }
}`,
                    output: "This code defines an Inventory class for product management. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"School\" with attributes for students, teachers, and classes, and methods to add and remove students and teachers, and to create classes.",
                    code: `<span class="keyword">import</span> java.util.List;
<span class="keyword">class</span> <span class="type">Student</span> {} <span class="keyword">class</span> <span class="type">Teacher</span> {} <span class="keyword">class</span> <span class="type">Course</span> {}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">School</span> {
    <span class="type">List</span>&lt;<span class="type">Student</span>&gt; students;
    <span class="type">List</span>&lt;<span class="type">Teacher</span>&gt; teachers;
    <span class="type">List</span>&lt;<span class="type">Course</span>&gt; classes;
    <span class="keyword">public</span> <span class="keyword">void</span> addStudent(<span class="type">Student</span> s) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">void</span> addTeacher(<span class="type">Teacher</span> t) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">void</span> createClass(<span class="type">Course</span> c) { <span class="comment">/* ... */</span> }
}`,
                    output: "This code defines the structure for a School management system. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"MusicLibrary\" with a collection of songs and methods to add and remove songs, and to play a random song.",
                    code: `<span class="keyword">import</span> java.util.*;
<span class="keyword">class</span> <span class="type">Song</span> {}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MusicLibrary</span> {
    <span class="type">List</span>&lt;<span class="type">Song</span>&gt; songs;
    <span class="keyword">public</span> <span class="keyword">void</span> addSong(<span class="type">Song</span> s) { songs.add(s); }
    <span class="keyword">public</span> <span class="keyword">void</span> removeSong(<span class="type">Song</span> s) { songs.remove(s); }
    <span class="keyword">public</span> <span class="type">Song</span> playRandomSong() {
        <span class="keyword">int</span> index = <span class="keyword">new</span> <span class="type">Random</span>().nextInt(songs.size());
        <span class="keyword">return</span> songs.get(index);
    }
}`,
                    output: "This code defines a MusicLibrary class for managing songs. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Shape\" with abstract methods for calculating area and perimeter, and subclasses for \"Rectangle\", \"Circle\", and \"Triangle\".",
                    code: `<span class="keyword">abstract</span> <span class="keyword">class</span> <span class="type">Shape</span> {
    <span class="keyword">public</span> <span class="keyword">abstract</span> <span class="keyword">double</span> getArea();
    <span class="keyword">public</span> <span class="keyword">abstract</span> <span class="keyword">double</span> getPerimeter();
}
<span class="keyword">class</span> <span class="type">Rectangle</span> <span class="keyword">extends</span> <span class="type">Shape</span> { <span class="comment">/* ... */</span> }
<span class="keyword">class</span> <span class="type">Circle</span> <span class="keyword">extends</span> <span class="type">Shape</span> { <span class="comment">/* ... */</span> }
<span class="keyword">class</span> <span class="type">Triangle</span> <span class="keyword">extends</span> <span class="type">Shape</span> { <span class="comment">/* ... */</span> }`,
                    output: "This code defines an abstract class hierarchy for shapes. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Movie\" with attributes for title, director, actors, and reviews, and methods for adding and retrieving reviews.",
                    code: `<span class="keyword">import</span> java.util.List;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Movie</span> {
    <span class="type">String</span> title, director;
    <span class="type">List</span>&lt;<span class="type">String</span>&gt; actors, reviews;
    <span class="keyword">public</span> <span class="keyword">void</span> addReview(<span class="type">String</span> review) { reviews.add(review); }
    <span class="keyword">public</span> <span class="type">List</span>&lt;<span class="type">String</span>&gt; getReviews() { <span class="keyword">return</span> reviews; }
}`,
                    output: "This code defines a Movie class for managing movie data. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called \"Restaurant\" with attributes for menu items, prices, and ratings, and methods to add and remove items, and to calculate average rating.",
                    code: `<span class="keyword">import</span> java.util.*;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Restaurant</span> {
    <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Double</span>&gt; menu;
    <span class="type">List</span>&lt;<span class="type">Integer</span>&gt; ratings;
    <span class="keyword">public</span> <span class="keyword">void</span> addItem(<span class="type">String</span> item, <span class="keyword">double</span> price) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">double</span> getAverageRating() { <span class="keyword">return</span> 0.0; <span class="comment">/* ... */</span> }
}`,
                    output: "This code defines a Restaurant class for managing menu and ratings. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class with methods to search for flights and hotels, and to book and cancel reservations.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TravelAgency</span> {
    <span class="keyword">public</span> <span class="type">List</span>&lt;<span class="type">Flight</span>&gt; searchFlights(<span class="type">String</span> from, <span class="type">String</span> to) { <span class="keyword">return</span> <span class="keyword">null</span>; }
    <span class="keyword">public</span> <span class="type">List</span>&lt;<span class="type">Hotel</span>&gt; searchHotels(<span class="type">String</span> city) { <span class="keyword">return</span> <span class="keyword">null</span>; }
    <span class="keyword">public</span> <span class="keyword">void</span> bookReservation(<span class="type">Object</span> details) { <span class="comment">/* ... */</span> }
    <span class="keyword">public</span> <span class="keyword">void</span> cancelReservation(<span class="type">Object</span> details) { <span class="comment">/* ... */</span> }
}`,
                    output: "This code defines a TravelAgency class structure. No output is produced on its own."
                },
                {
                    question: "Create a class showing an example of default constructor.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DefaultConstructor</span> {
    <span class="type">DefaultConstructor</span>() {
        <span class="type">System</span>.out.println(<span class="string">"Default constructor called."</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">DefaultConstructor</span>();
    }
}`,
                    output: "Default constructor called."
                },
                {
                    question: "Create a class showing an example of parameterized constructor.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ParameterizedConstructor</span> {
    <span class="type">String</span> name;
    <span class="type">ParameterizedConstructor</span>(<span class="type">String</span> name) {
        <span class="keyword">this</span>.name = name;
        <span class="type">System</span>.out.println(<span class="string">"Constructor called with name: "</span> + name);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">ParameterizedConstructor</span>(<span class="string">"Java"</span>);
    }
}`,
                    output: "Constructor called with name: Java"
                },
                {
                    question: "Create a class showing an example of copy constructor.",
                    code: `<span class="keyword">class</span> <span class="type">Point</span> {
    <span class="keyword">int</span> x, y;
    <span class="type">Point</span>(<span class="keyword">int</span> x, <span class="keyword">int</span> y) { <span class="keyword">this</span>.x = x; <span class="keyword">this</span>.y = y; }
    <span class="type">Point</span>(<span class="type">Point</span> other) { <span class="keyword">this</span>.x = other.x; <span class="keyword">this</span>.y = other.y; }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CopyConstructor</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Point</span> p1 = <span class="keyword">new</span> <span class="type">Point</span>(10, 20);
        <span class="type">Point</span> p2 = <span class="keyword">new</span> <span class="type">Point</span>(p1);
        <span class="type">System</span>.out.println(<span class="string">"Copied point: ("</span> + p2.x + <span class="string">", "</span> + p2.y + <span class="string">")"</span>);
    }
}`,
                    output: "Copied point: (10, 20)"
                },
                {
                    question: "Create a class entering the rollno, name and class of the student from user but rollno should be automatically generated as we enter the information of 10 students",
                    code: `<span class="keyword">class</span> <span class="type">Student</span> {
    <span class="keyword">static</span> <span class="keyword">int</span> nextRollNo = 1;
    <span class="keyword">int</span> rollNo; <span class="type">String</span> name;
    <span class="type">Student</span>(<span class="type">String</span> name) {
        <span class="keyword">this</span>.rollNo = nextRollNo++;
        <span class="keyword">this</span>.name = name;
    }
    <span class="keyword">void</span> display() { <span class="type">System</span>.out.println(rollNo + <span class="string">" "</span> + name); }
}
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AutoRollNo</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">new</span> <span class="type">Student</span>(<span class="string">"Alice"</span>).display();
        <span class="keyword">new</span> <span class="type">Student</span>(<span class="string">"Bob"</span>).display();
    }
}`,
                    output: "1 Alice\n2 Bob"
                },
                {
                    question: "Create a class showing the area of circle and rectangle by method overloading.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AreaOverloading</span> {
    <span class="keyword">void</span> area(<span class="keyword">float</span> r) { <span class="type">System</span>.out.println(<span class="string">"Circle Area: "</span> + (3.14 * r * r)); }
    <span class="keyword">void</span> area(<span class="keyword">float</span> l, <span class="keyword">float</span> b) { <span class="type">System</span>.out.println(<span class="string">"Rectangle Area: "</span> + (l * b)); }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">AreaOverloading</span> obj = <span class="keyword">new</span> <span class="type">AreaOverloading</span>();
        obj.area(5);
        obj.area(4, 6);
    }
}`,
                    output: "Circle Area: 78.5\nRectangle Area: 24.0"
                },
                {
                    question: "Create a class, entering the command line arguments from the user and show all the arguments as output..",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CommandLineArgs</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Arguments are:"</span>);
        <span class="keyword">for</span>(<span class="type">String</span> s : args) {
            <span class="type">System</span>.out.println(s);
        }
    }
}`,
                    output: "To run: java CommandLineArgs arg1 arg2\nOutput:\nArguments are:\narg1\narg2"
                },
                {
                    question: "Write a Java program to create a class called Person with private instance variables name, age. and country. Provide public getter and setter methods to access and modify these variables.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Person</span> {
    <span class="keyword">private</span> <span class="type">String</span> name, country;
    <span class="keyword">private</span> <span class="keyword">int</span> age;
    <span class="keyword">public</span> <span class="type">String</span> getName() { <span class="keyword">return</span> name; }
    <span class="keyword">public</span> <span class="keyword">void</span> setName(<span class="type">String</span> name) { <span class="keyword">this</span>.name = name; }
    <span class="comment">// ... other getters and setters ...</span>
}`,
                    output: "This code defines a Person class with encapsulated fields. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called BankAccount with private instance variables accountNumber and balance. Provide public getter and setter methods to access and modify these variables.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">BankAccount</span> {
    <span class="keyword">private</span> <span class="type">String</span> accountNumber;
    <span class="keyword">private</span> <span class="keyword">double</span> balance;
    <span class="keyword">public</span> <span class="type">String</span> getAccountNumber() { <span class="keyword">return</span> accountNumber; }
    <span class="keyword">public</span> <span class="keyword">void</span> setAccountNumber(<span class="type">String</span> acc) { <span class="keyword">this</span>.accountNumber = acc; }
    <span class="keyword">public</span> <span class="keyword">double</span> getBalance() { <span class="keyword">return</span> balance; }
    <span class="keyword">public</span> <span class="keyword">void</span> setBalance(<span class="keyword">double</span> bal) { <span class="keyword">this</span>.balance = bal; }
}`,
                    output: "This code defines a BankAccount class with encapsulated fields. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called Rectangle with private instance variables length and width. Provide public getter and setter methods to access and modify these variables.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Rectangle</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> length, width;
    <span class="keyword">public</span> <span class="keyword">double</span> getLength() { <span class="keyword">return</span> length; }
    <span class="keyword">public</span> <span class="keyword">void</span> setLength(<span class="keyword">double</span> l) { <span class="keyword">this</span>.length = l; }
    <span class="keyword">public</span> <span class="keyword">double</span> getWidth() { <span class="keyword">return</span> width; }
    <span class="keyword">public</span> <span class="keyword">void</span> setWidth(<span class="keyword">double</span> w) { <span class="keyword">this</span>.width = w; }
}`,
                    output: "This code defines a Rectangle class with encapsulated fields. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called Employee with private instance variables employee_id, employee_name, and employee_salary. Provide public getter and setter methods to access and modify the id and name variables, but provide a getter method for the salary variable that returns a formatted string.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Employee</span> {
    <span class="keyword">private</span> <span class="keyword">int</span> employee_id;
    <span class="keyword">private</span> <span class="type">String</span> employee_name;
    <span class="keyword">private</span> <span class="keyword">double</span> employee_salary;
    <span class="comment">// ... getters and setters for id and name ...</span>
    <span class="keyword">public</span> <span class="type">String</span> getFormattedSalary() {
        <span class="keyword">return</span> <span class="type">String</span>.format(<span class="string">"$%,.2f"</span>, employee_salary);
    }
}`,
                    output: "This code defines an Employee class with a special getter for salary. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called Circle with a private instance variable radius. Provide public getter and setter methods to access and modify the radius variable. However, provide two methods called calculateArea() and calculatePerimeter() that return the calculated area and perimeter based on the current radius value.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Circle</span> {
    <span class="keyword">private</span> <span class="keyword">double</span> radius;
    <span class="keyword">public</span> <span class="keyword">double</span> getRadius() { <span class="keyword">return</span> radius; }
    <span class="keyword">public</span> <span class="keyword">void</span> setRadius(<span class="keyword">double</span> r) { <span class="keyword">this</span>.radius = r; }
    <span class="keyword">public</span> <span class="keyword">double</span> calculateArea() { <span class="keyword">return</span> <span class="type">Math</span>.PI * radius * radius; }
    <span class="keyword">public</span> <span class="keyword">double</span> calculatePerimeter() { <span class="keyword">return</span> 2 * <span class="type">Math</span>.PI * radius; }
}`,
                    output: "This code defines a Circle class with calculation methods. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called Car with private instance variables company_name, model_name, year, and mileage. Provide public getter and setter methods to access and modify the company_name, model_name, and year variables. However, only provide a getter method for the mileage variable.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Car</span> {
    <span class="keyword">private</span> <span class="type">String</span> company_name, model_name;
    <span class="keyword">private</span> <span class="keyword">int</span> year;
    <span class="keyword">private</span> <span class="keyword">double</span> mileage;
    <span class="comment">// ... getters and setters for name, model, year ...</span>
    <span class="keyword">public</span> <span class="keyword">double</span> getMileage() { <span class="keyword">return</span> mileage; }
}`,
                    output: "This code defines a Car class with a read-only mileage property. No output is produced on its own."
                },
                {
                    question: "Write a Java program to create a class called Student with private instance variables student_id, student_name, and grades. Provide public getter and setter methods to access and modify the student_id and student_name variables. However, provide a method called addGrade() that allows adding a grade to the grades variable while performing additional validation.",
                    code: `<span class="keyword">import</span> java.util.List;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Student</span> {
    <span class="keyword">private</span> <span class="keyword">int</span> student_id;
    <span class="keyword">private</span> <span class="type">String</span> student_name;
    <span class="keyword">private</span> <span class="type">List</span>&lt;<span class="type">Double</span>&gt; grades;
    <span class="comment">// ... getters and setters for id and name ...</span>
    <span class="keyword">public</span> <span class="keyword">void</span> addGrade(<span class="keyword">double</span> grade) {
        <span class="keyword">if</span> (grade >= 0 && grade <= 100) {
            grades.add(grade);
        }
    }
}`,
                    output: "This code defines a Student class with a validated method for adding grades. No output is produced on its own."
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (oopData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                oopData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) {
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = oopData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        }
        // Placeholder for the new packages page
        else if (body.classList.contains('packages-page')) {
            const packagesData = [
                {
                    question: "Create a Java program to access the java.util.Date class through import keyword and print the current date of the system.",
                    code: `<span class="comment">// File: ShowDate.java</span>
<span class="keyword">package</span> com.example;
<span class="keyword">import</span> java.util.Date;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ShowDate</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Date</span> date = <span class="keyword">new</span> <span class="type">Date</span>();
        <span class="type">System</span>.out.println(<span class="string">"Current Date: "</span> + date);
    }
}`,
                    output: "Current Date: [Current system date and time will be printed, e.g., Tue May 21 15:30:00 GMT 2024]"
                },
                {
                    question: "Create a Java program to access the java.util.Date class through qualified way and print the current date of the system.",
                    code: `<span class="comment">// File: ShowDateQualified.java</span>
<span class="keyword">package</span> com.example;

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ShowDateQualified</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="comment">// Using the fully qualified name</span>
        java.util.Date date = <span class="keyword">new</span> java.util.Date();
        <span class="type">System</span>.out.println(<span class="string">"Current Date: "</span> + date);
    }
}`,
                    output: "Current Date: [Current system date and time will be printed, e.g., Tue May 21 15:30:00 GMT 2024]"
                },
                {
                    question: "Create a Java program to access the java.util.Date class through import keyword and print the current date of the system but inherit the Date class.",
                    code: `<span class="comment">// File: MyDate.java</span>
<span class="keyword">package</span> com.example;
<span class="keyword">import</span> java.util.Date;

<span class="comment">// Note: Inheriting from final classes like Date is not best practice, but shown for example.</span>
<span class="keyword">class</span> <span class="type">MyDate</span> <span class="keyword">extends</span> <span class="type">Date</span> {
    <span class="comment">// This class now has all the properties of Date</span>
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestMyDate</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">MyDate</span> myDate = <span class="keyword">new</span> <span class="type">MyDate</span>();
        <span class="type">System</span>.out.println(<span class="string">"Current Date from inherited class: "</span> + myDate);
    }
}`,
                    output: "Current Date from inherited class: [Current system date and time will be printed]"
                },
                {
                    question: "Create a Java program to access the java.util.Date class through qualified way and print the current date of the system but inherit the Date class.",
                    code: `<span class="comment">// File: MyQualifiedDate.java</span>
<span class="keyword">package</span> com.example;

<span class="keyword">class</span> <span class="type">MyQualifiedDate</span> <span class="keyword">extends</span> java.util.Date {
    <span class="comment">// Inherits from java.util.Date directly</span>
}

<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestMyQualifiedDate</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">MyQualifiedDate</span> myDate = <span class="keyword">new</span> <span class="type">MyQualifiedDate</span>();
        <span class="type">System</span>.out.println(<span class="string">"Current Date: "</span> + myDate);
    }
}`,
                    output: "Current Date: [Current system date and time will be printed]"
                },
                {
                    question: "Create a Java program to create a package with multiple default classes.",
                    code: `<span class="comment">// File: com/example/utils/Utils.java</span>
<span class="keyword">package</span> com.example.utils;

<span class="comment">// This class is only visible within the com.example.utils package</span>
<span class="keyword">class</span> <span class="type">StringUtil</span> {
    <span class="keyword">void</span> print() { <span class="type">System</span>.out.println(<span class="string">"String Utility"</span>); }
}

<span class="comment">// This class is also only visible within the com.example.utils package</span>
<span class="keyword">class</span> <span class="type">MathUtil</span> {
    <span class="keyword">void</span> print() { <span class="type">System</span>.out.println(<span class="string">"Math Utility"</span>); }
}`,
                    output: "This code defines two default-access classes. They can be used by other classes in the same package but not from outside the package. No direct output."
                },
                {
                    question: "Create a Java program to create a package with 4 public classes, create the object in another file and call the function created in those classes.",
                    code: `<span class="comment">// File 1: com/example/vehicles/Car.java</span>
<span class="keyword">package</span> com.example.vehicles;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Car</span> { <span class="keyword">public</span> <span class="keyword">void</span> start() { <span class="type">System</span>.out.println(<span class="string">"Car started"</span>); } }

<span class="comment">// File 2: com/example/vehicles/Bike.java</span>
<span class="keyword">package</span> com.example.vehicles;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Bike</span> { <span class="keyword">public</span> <span class="keyword">void</span> start() { <span class="type">System</span>.out.println(<span class="string">"Bike started"</span>); } }

<span class="comment">// ... (and 2 more public classes in separate files) ...</span>

<span class="comment">// File 5: TestVehicles.java (in a different package)</span>
<span class="keyword">import</span> com.example.vehicles.*;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestVehicles</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Car</span> myCar = <span class="keyword">new</span> <span class="type">Car</span>();
        <span class="type">Bike</span> myBike = <span class="keyword">new</span> <span class="type">Bike</span>();
        myCar.start();
        myBike.start();
    }
}`,
                    output: "Car started\nBike started"
                },
                {
                    question: "Write a Java program to perform employee payroll processing using packages.",
                    code: `<span class="comment">// File 1: employee/Emp.java</span>
<span class="keyword">package</span> employee;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Emp</span> {
    <span class="keyword">public</span> <span class="type">String</span> name;
    <span class="keyword">public</span> <span class="keyword">int</span> empid;
    <span class="keyword">public</span> <span class="keyword">double</span> bpay, hra, da, pf, grosspay, npay;

    <span class="keyword">public</span> <span class="keyword">void</span> calculate() {
        da = bpay * 0.5;
        hra = bpay * 0.15;
        pf = bpay * 0.12;
        grosspay = bpay + da + hra;
        npay = grosspay - pf;
    }
}

<span class="comment">// File 2: Emppay.java</span>
<span class="keyword">import</span> employee.Emp;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Emppay</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Emp</span> e = <span class="keyword">new</span> <span class="type">Emp</span>();
        e.name = <span class="string">"John Doe"</span>;
        e.empid = 101;
        e.bpay = 50000;
        e.calculate();
        <span class="type">System</span>.out.println(<span class="string">"Gross Pay: "</span> + e.grosspay);
        <span class="type">System</span>.out.println(<span class="string">"Net Pay: "</span> + e.npay);
    }
}`,
                    output: "Gross Pay: 82500.0\nNet Pay: 76500.0"
                },
                {
                    question: "Create a Java program to create a package with public class and protected members to be accessed in another class.",
                    code: `<span class="comment">// File 1: mypack/A.java</span>
<span class="keyword">package</span> mypack;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">A</span> {
    <span class="keyword">protected</span> <span class="keyword">void</span> msg() {
        <span class="type">System</span>.out.println(<span class="string">"Hello from protected method"</span>);
    }
}

<span class="comment">// File 2: otherpack/B.java</span>
<span class="keyword">package</span> otherpack;
<span class="keyword">import</span> mypack.*;
<span class="keyword">class</span> <span class="type">B</span> <span class="keyword">extends</span> <span class="type">A</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span> args[]) {
        <span class="type">B</span> obj = <span class="keyword">new</span> <span class="type">B</span>();
        obj.msg(); <span class="comment">// Can access protected member through inheritance</span>
    }
}`,
                    output: "Hello from protected method"
                },
                {
                    question: "Create a Java program to create a nested package i.e. c4.sample with public class and protected members to be accessed in another class.",
                    code: `<span class="comment">// File 1: c4/sample/Nested.java</span>
<span class="keyword">package</span> c4.sample;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Nested</span> {
    <span class="keyword">protected</span> <span class="keyword">void</span> display() {
        <span class="type">System</span>.out.println(<span class="string">"Inside nested package c4.sample"</span>);
    }
}

<span class="comment">// File 2: TestNested.java</span>
<span class="keyword">import</span> c4.sample.Nested;
<span class="keyword">class</span> <span class="type">TestNested</span> <span class="keyword">extends</span> <span class="type">Nested</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">TestNested</span> obj = <span class="keyword">new</span> <span class="type">TestNested</span>();
        obj.display();
    }
}`,
                    output: "Inside nested package c4.sample"
                },
                {
                    question: "Create a Java program to create a package with public class and public members to be accessed in another class.",
                    code: `<span class="comment">// File 1: mypack/Calculator.java</span>
<span class="keyword">package</span> mypack;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">Calculator</span> {
    <span class="keyword">public</span> <span class="keyword">int</span> add(<span class="keyword">int</span> a, <span class="keyword">int</span> b) {
        <span class="keyword">return</span> a + b;
    }
}

<span class="comment">// File 2: TestCalculator.java</span>
<span class="keyword">import</span> mypack.Calculator;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">TestCalculator</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Calculator</span> calc = <span class="keyword">new</span> <span class="type">Calculator</span>();
        <span class="type">System</span>.out.println(<span class="string">"Sum: "</span> + calc.add(10, 20));
    }
}`,
                    output: "Sum: 30"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (packagesData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                packagesData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) {
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = packagesData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('single-dimension-arrays-page')) {
            const singleDimensionArraysData = [
                {
                    question: "Program to copy all elements of one array into another array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CopyArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] sourceArr = {1, 2, 3, 4, 5};
        <span class="keyword">int</span>[] destArr = <span class="keyword">new</span> <span class="keyword">int</span>[sourceArr.length];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < sourceArr.length; i++) {
            destArr[i] = sourceArr[i];
        }
        <span class="type">System</span>.out.println(<span class="string">"Copied Array: "</span> + <span class="type">Arrays</span>.toString(destArr));
    }
}`,
                    output: "Copied Array: [1, 2, 3, 4, 5]"
                },
                {
                    question: "Program to find the frequency of each element in the array",
                    code: `<span class="keyword">import</span> java.util.HashMap;
<span class="keyword">import</span> java.util.Map;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ArrayFrequency</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 8, 3, 2, 2, 2, 5, 1};
        <span class="type">Map</span>&lt;<span class="type">Integer</span>, <span class="type">Integer</span>&gt; frequencyMap = <span class="keyword">new</span> <span class="type">HashMap</span>&lt;&gt;();
        <span class="keyword">for</span> (<span class="keyword">int</span> num : arr) {
            frequencyMap.put(num, frequencyMap.getOrDefault(num, 0) + 1);
        }
        <span class="type">System</span>.out.println(<span class="string">"Element Frequency:"</span>);
        <span class="keyword">for</span> (<span class="type">Map</span>.Entry&lt;<span class="type">Integer</span>, <span class="type">Integer</span>&gt; entry : frequencyMap.entrySet()) {
            <span class="type">System</span>.out.println(entry.getKey() + <span class="string">" : "</span> + entry.getValue());
        }
    }
}`,
                    output: "Element Frequency:\n1 : 2\n2 : 4\n3 : 1\n5 : 1\n8 : 1"
                },
                {
                    question: "Program to left rotate the elements of an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LeftRotate</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5};
        <span class="keyword">int</span> first = arr[0];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < arr.length - 1; i++) {
            arr[i] = arr[i + 1];
        }
        arr[arr.length - 1] = first;
        <span class="type">System</span>.out.println(<span class="string">"Array after left rotation: "</span> + <span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "Array after left rotation: [2, 3, 4, 5, 1]"
                },
                {
                    question: "Program to print the duplicate elements of an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FindDuplicates</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 2, 7, 8, 8, 3};
        <span class="type">System</span>.out.println(<span class="string">"Duplicate elements:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < arr.length; i++) {
            <span class="keyword">for</span> (<span class="keyword">int</span> j = i + 1; j < arr.length; j++) {
                <span class="keyword">if</span> (arr[i] == arr[j]) {
                    <span class="type">System</span>.out.println(arr[j]);
                }
            }
        }
    }
}`,
                    output: "Duplicate elements:\n2\n3\n8"
                },
                {
                    question: "Program to print the elements of an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PrintArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {10, 20, 30, 40, 50};
        <span class="type">System</span>.out.println(<span class="string">"Elements of array:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> element : arr) {
            <span class="type">System</span>.out.print(element + <span class="string">" "</span>);
        }
    }
}`,
                    output: "Elements of array:\n10 20 30 40 50 "
                },
                {
                    question: "Program to print the elements of an array in reverse order",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5};
        <span class="type">System</span>.out.println(<span class="string">"Array in reverse order:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> i = arr.length - 1; i >= 0; i--) {
            <span class="type">System</span>.out.print(arr[i] + <span class="string">" "</span>);
        }
    }
}`,
                    output: "Array in reverse order:\n5 4 3 2 1 "
                },
                {
                    question: "Program to print the elements of an array present on even position",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">EvenPosition</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5, 6};
        <span class="type">System</span>.out.println(<span class="string">"Elements on even positions:"</span>);
        <span class="comment">// Position 2, 4, 6... means index 1, 3, 5...</span>
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i < arr.length; i = i + 2) {
            <span class="type">System</span>.out.print(arr[i] + <span class="string">" "</span>);
        }
    }
}`,
                    output: "Elements on even positions:\n2 4 6 "
                },
                {
                    question: "Program to print the elements of an array present on odd position",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">OddPosition</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5, 6};
        <span class="type">System</span>.out.println(<span class="string">"Elements on odd positions:"</span>);
        <span class="comment">// Position 1, 3, 5... means index 0, 2, 4...</span>
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < arr.length; i = i + 2) {
            <span class="type">System</span>.out.print(arr[i] + <span class="string">" "</span>);
        }
    }
}`,
                    output: "Elements on odd positions:\n1 3 5 "
                },
                {
                    question: "Program to print the largest element in an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LargestElement</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {25, 11, 7, 75, 56};
        <span class="keyword">int</span> max = arr[0];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i < arr.length; i++) {
            <span class="keyword">if</span> (arr[i] > max) max = arr[i];
        }
        <span class="type">System</span>.out.println(<span class="string">"Largest element: "</span> + max);
    }
}`,
                    output: "Largest element: 75"
                },
                {
                    question: "Program to print the smallest element in an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SmallestElement</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {25, 11, 7, 75, 56};
        <span class="keyword">int</span> min = arr[0];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 1; i < arr.length; i++) {
            <span class="keyword">if</span> (arr[i] < min) min = arr[i];
        }
        <span class="type">System</span>.out.println(<span class="string">"Smallest element: "</span> + min);
    }
}`,
                    output: "Smallest element: 7"
                },
                {
                    question: "Program to print the number of elements present in an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ArrayLength</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5};
        <span class="type">System</span>.out.println(<span class="string">"Number of elements: "</span> + arr.length);
    }
}`,
                    output: "Number of elements: 5"
                },
                {
                    question: "Program to print the sum of all the items of the array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SumOfArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5};
        <span class="keyword">int</span> sum = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> num : arr) {
            sum = sum + num;
        }
        <span class="type">System</span>.out.println(<span class="string">"Sum of all elements: "</span> + sum);
    }
}`,
                    output: "Sum of all elements: 15"
                },
                {
                    question: "Program to right rotate the elements of an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RightRotate</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5};
        <span class="keyword">int</span> last = arr[arr.length - 1];
        <span class="keyword">for</span> (<span class="keyword">int</span> i = arr.length - 1; i > 0; i--) {
            arr[i] = arr[i - 1];
        }
        arr[0] = last;
        <span class="type">System</span>.out.println(<span class="string">"Array after right rotation: "</span> + <span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "Array after right rotation: [5, 1, 2, 3, 4]"
                },
                {
                    question: "Program to sort the elements of an array in ascending order",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SortAscending</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {5, 2, 8, 7, 1};
        <span class="type">Arrays</span>.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Array sorted in ascending order: "</span> + <span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "Array sorted in ascending order: [1, 2, 5, 7, 8]"
                },
                {
                    question: "Program to sort the elements of an array in descending order",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">import</span> java.util.Collections;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SortDescending</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Integer</span>[] arr = {5, 2, 8, 7, 1}; <span class="comment">// Use wrapper class for reverseOrder</span>
        <span class="type">Arrays</span>.sort(arr, <span class="type">Collections</span>.reverseOrder());
        <span class="type">System</span>.out.println(<span class="string">"Array sorted in descending order: "</span> + <span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "Array sorted in descending order: [8, 7, 5, 2, 1]"
                },
                {
                    question: "Program to Find 3rd Largest Number in an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ThirdLargest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 5, 6, 3, 2, 9};
        <span class="type">Arrays</span>.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Third largest number: "</span> + arr[arr.length - 3]);
    }
}`,
                    output: "Third largest number: 5"
                },
                {
                    question: "Program to Find 2nd Largest Number in an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SecondLargest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 5, 6, 3, 2, 9};
        <span class="type">Arrays</span>.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Second largest number: "</span> + arr[arr.length - 2]);
    }
}`,
                    output: "Second largest number: 6"
                },
                {
                    question: "Program to Find Largest Number in an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FindLargest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 5, 6, 3, 9, 2};
        <span class="type">Arrays</span>.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Largest number: "</span> + arr[arr.length - 1]);
    }
}`,
                    output: "Largest number: 9"
                },
                {
                    question: "Program to Find 2nd Smallest Number in an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SecondSmallest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {5, 2, 8, 7, 1, 9};
        <span class="type">Arrays</span>.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Second smallest number: "</span> + arr[1]);
    }
}`,
                    output: "Second smallest number: 2"
                },
                {
                    question: "Program to Find Smallest Number in an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FindSmallest</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {5, 2, 8, 7, 1, 9};
        <span class="type">Arrays</span>.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Smallest number: "</span> + arr[0]);
    }
}`,
                    output: "Smallest number: 1"
                },
                {
                    question: "Program to Remove Duplicate Element in an array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">import</span> java.util.LinkedHashSet;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RemoveDuplicates</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Integer</span>[] arr = {1, 2, 5, 2, 6, 1, 5};
        <span class="type">LinkedHashSet</span>&lt;<span class="type">Integer</span>&gt; set = <span class="keyword">new</span> <span class="type">LinkedHashSet</span>&lt;&gt;(<span class="type">Arrays</span>.asList(arr));
        <span class="type">Integer</span>[] result = set.toArray(<span class="keyword">new</span> <span class="type">Integer</span>[0]);
        <span class="type">System</span>.out.println(<span class="string">"Array without duplicates: "</span> + <span class="type">Arrays</span>.toString(result));
    }
}`,
                    output: "Array without duplicates: [1, 2, 5, 6]"
                },
                {
                    question: "Program to Print Odd and Even Numbers from an array",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PrintEvenOdd</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {1, 2, 3, 4, 5, 6};
        <span class="type">System</span>.out.println(<span class="string">"Even Numbers:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> num : arr) {
            <span class="keyword">if</span> (num % 2 == 0) <span class="type">System</span>.out.print(num + <span class="string">" "</span>);
        }
        <span class="type">System</span>.out.println(<span class="string">"\nOdd Numbers:"</span>);
        <span class="keyword">for</span> (<span class="keyword">int</span> num : arr) {
            <span class="keyword">if</span> (num % 2 != 0) <span class="type">System</span>.out.print(num + <span class="string">" "</span>);
        }
    }
}`,
                    output: "Even Numbers:\n2 4 6 \nOdd Numbers:\n1 3 5 "
                },
                {
                    question: "How to Sort an Array in Java",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HowToSort</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="keyword">int</span>[] arr = {10, 50, 20, 90, 30};
        <span class="type">System</span>.out.println(<span class="string">"Original: "</span> + <span class="type">Arrays</span>.toString(arr));
        <span class="type">Arrays</span>.sort(arr);
        <span class="type">System</span>.out.println(<span class="string">"Sorted:   "</span> + <span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "Original: [10, 50, 20, 90, 30]\nSorted:   [10, 20, 30, 50, 90]"
                }
            ];

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (singleDimensionArraysData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                singleDimensionArraysData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) {
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = singleDimensionArraysData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output.replace(/\n/g, '<br>')}</p>`;
                    }
                });
            }
        } else if (body.classList.contains('strings-page')) {
            const stringsData = [
                {
                    question: "Program to Check if a String contains only digits?",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ContainsOnlyDigits</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">boolean</span> onlyDigits(<span class="type">String</span> str) {
        <span class="keyword">return</span> str.matches(<span class="string">"[0-9]+"</span>);
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Contains only digits ('12345'): "</span> + onlyDigits(<span class="string">"12345"</span>));
        <span class="type">System</span>.out.println(<span class="string">"Contains only digits ('123a45'): "</span> + onlyDigits(<span class="string">"123a45"</span>));
    }
}`,
                    output: "Contains only digits ('12345'): true<br>Contains only digits ('123a45'): false"
                },
                {
                    question: "Program to perform Deep Copy for String?",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringCopy</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> original = <span class="string">"Hello"</span>;
        <span class="comment">// Since String is immutable, a new reference is all that's needed.</span>
        <span class="comment">// There is no concept of a "deep copy" for an immutable object.</span>
        <span class="type">String</span> copy = <span class="keyword">new</span> <span class="type">String</span>(original);
        <span class="type">System</span>.out.println(<span class="string">"Original: "</span> + original);
        <span class="type">System</span>.out.println(<span class="string">"Copy: "</span> + copy);
        <span class="type">System</span>.out.println(<span class="string">"Are they the same object? "</span> + (original == copy));
        <span class="type">System</span>.out.println(<span class="string">"Do they have the same value? "</span> + original.equals(copy));
    }
}`,
                    output: "Original: Hello<br>Copy: Hello<br>Are they the same object? false<br>Do they have the same value? true"
                },
                {
                    question: "Program to prove String is immutable programmatically?",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringImmutability</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> s1 = <span class="string">"Java"</span>;
        <span class="type">System</span>.out.println(<span class="string">"s1 before concat: "</span> + s1);
        <span class="type">System</span>.out.println(<span class="string">"s1 hashcode: "</span> + s1.hashCode());
        
        <span class="type">String</span> s2 = s1.concat(<span class="string">" is great"</span>);
        <span class="type">System</span>.out.println(<span class="string">"s1 after concat: "</span> + s1); <span class="comment">// s1 remains unchanged</span>
        <span class="type">System</span>.out.println(<span class="string">"s2: "</span> + s2);
        <span class="type">System</span>.out.println(<span class="string">"s2 hashcode: "</span> + s2.hashCode());
    }
}`,
                    output: "s1 before concat: Java<br>s1 hashcode: 2301506<br>s1 after concat: Java<br>s2: Java is great<br>s2 hashcode: -1828359045"
                },
                {
                    question: "Program to remove all occurrences of a given character from input String?",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RemoveChar</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Hello World"</span>;
        <span class="keyword">char</span> charToRemove = <span class="string">'l'</span>;
        <span class="type">String</span> result = str.replace(<span class="type">String</span>.valueOf(charToRemove), <span class="string">""</span>);
        <span class="type">System</span>.out.println(<span class="string">"Result: "</span> + result);
    }
}`,
                    output: "Result: Heo Word"
                },
                {
                    question: "Program to append the string using StringBuffer class",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AppendStringBuffer</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">StringBuffer</span> sb = <span class="keyword">new</span> <span class="type">StringBuffer</span>(<span class="string">"Hello"</span>);
        sb.append(<span class="string">" World"</span>);
        <span class="type">System</span>.out.println(sb.toString());
    }
}`,
                    output: "Hello World"
                },
                {
                    question: "Program to insert the string using StringBuffer class",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">InsertStringBuffer</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">StringBuffer</span> sb = <span class="keyword">new</span> <span class="type">StringBuffer</span>(<span class="string">"HelloWorld"</span>);
        sb.insert(5, <span class="string">" "</span>); <span class="comment">// Insert space at index 5</span>
        <span class="type">System</span>.out.println(sb.toString());
    }
}`,
                    output: "Hello World"
                },
                {
                    question: "Program to Add Characters to a String (Concatenation)",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AddCharsToString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java"</span>;
        str = str + <span class="string">" is fun"</span>;
        <span class="type">System</span>.out.println(str);
    }
}`,
                    output: "Java is fun"
                },
                {
                    question: "Program to Add Characters to a String (StringBuilder)",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AddCharsStringBuilder</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">StringBuilder</span> sb = <span class="keyword">new</span> <span class="type">StringBuilder</span>(<span class="string">"Java"</span>);
        sb.append(<span class="string">" is efficient"</span>);
        <span class="type">System</span>.out.println(sb.toString());
    }
}`,
                    output: "Java is efficient"
                },
                {
                    question: "Program to Check Anagram",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">AnagramCheck</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str1 = <span class="string">"listen"</span>;
        <span class="type">String</span> str2 = <span class="string">"silent"</span>;
        <span class="keyword">char</span>[] arr1 = str1.toCharArray();
        <span class="keyword">char</span>[] arr2 = str2.toCharArray();
        <span class="type">Arrays</span>.sort(arr1);
        <span class="type">Arrays</span>.sort(arr2);
        <span class="keyword">if</span> (<span class="type">Arrays</span>.equals(arr1, arr2)) {
            <span class="type">System</span>.out.println(<span class="string">"Strings are anagrams."</span>);
        } <span class="keyword">else</span> {
            <span class="type">System</span>.out.println(<span class="string">"Strings are not anagrams."</span>);
        }
    }
}`,
                    output: "Strings are anagrams."
                },
                {
                    question: "Program to check whether a string is a Palindrome",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PalindromeCheck</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"madam"</span>;
        <span class="type">String</span> reversed = <span class="keyword">new</span> <span class="type">StringBuilder</span>(str).reverse().toString();
        <span class="keyword">if</span> (str.equals(reversed)) {
            <span class="type">System</span>.out.println(str + <span class="string">" is a palindrome."</span>);
        } <span class="keyword">else</span> {
            <span class="type">System</span>.out.println(str + <span class="string">" is not a palindrome."</span>);
        }
    }
}`,
                    output: "madam is a palindrome."
                },
                {
                    question: "Program to Convert Enum to String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">EnumToString</span> {
    <span class="keyword">public</span> <span class="keyword">enum</span> <span class="type">Level</span> { LOW, MEDIUM, HIGH }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="type">Level</span>.HIGH.name();
        <span class="type">System</span>.out.println(<span class="string">"Enum as string: "</span> + str);
    }
}`,
                    output: "Enum as string: HIGH"
                },
                {
                    question: "Program to Convert String to String Array",
                    code: `<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringToArray</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java,Python,C++"</span>;
        <span class="type">String</span>[] arr = str.split(<span class="string">","</span>);
        <span class="type">System</span>.out.println(<span class="type">Arrays</span>.toString(arr));
    }
}`,
                    output: "[Java, Python, C++]"
                },
                {
                    question: "Program to count number of words in a String?",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountWords</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"This is a sample sentence."</span>;
        <span class="type">String</span>[] words = str.split(<span class="string">"\\s+"</span>);
        <span class="type">System</span>.out.println(<span class="string">"Number of words: "</span> + words.length);
    }
}`,
                    output: "Number of words: 5"
                },
                {
                    question: "Program to count the total number of characters in a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountCharacters</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Hello World"</span>;
        <span class="type">System</span>.out.println(<span class="string">"Total characters: "</span> + str.length());
    }
}`,
                    output: "Total characters: 11"
                },
                {
                    question: "Program to count the total number of punctuation characters exists in a String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountPunctuation</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Hello, world! How are you?"</span>;
        <span class="keyword">int</span> count = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < str.length(); i++) {
            <span class="keyword">char</span> ch = str.charAt(i);
            <span class="keyword">if</span> (ch == <span class="string">'!'</span> || ch == <span class="string">','</span> || ch == <span class="string">';'</span> || ch == <span class="string">'.'</span> || ch == <span class="string">'?'</span>) {
                count++;
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Punctuation count: "</span> + count);
    }
}`,
                    output: "Punctuation count: 3"
                },
                {
                    question: "Program to count the total number of vowels and consonants in a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountVowelsConsonants</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java Programming"</span>;
        <span class="keyword">int</span> vowels = 0, consonants = 0;
        str = str.toLowerCase();
        <span class="keyword">for</span> (<span class="keyword">char</span> ch : str.toCharArray()) {
            <span class="keyword">if</span> (ch >= <span class="string">'a'</span> && ch <= <span class="string">'z'</span>) {
                <span class="keyword">if</span> (ch == <span class="string">'a'</span> || ch == <span class="string">'e'</span> || ch == <span class="string">'i'</span> || ch == <span class="string">'o'</span> || ch == <span class="string">'u'</span>) {
                    vowels++;
                } <span class="keyword">else</span> {
                    consonants++;
                }
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Vowels: "</span> + vowels + <span class="string">", Consonants: "</span> + consonants);
    }
}`,
                    output: "Vowels: 5, Consonants: 11"
                },
                {
                    question: "Program to determine whether a given string is palindrome",
                    code: `<span class="comment">// Same as question 10, showing a different implementation</span>
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IsPalindrome</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"racecar"</span>;
        <span class="keyword">boolean</span> isPalindrome = <span class="keyword">true</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < str.length() / 2; i++) {
            <span class="keyword">if</span> (str.charAt(i) != str.charAt(str.length() - 1 - i)) {
                isPalindrome = <span class="keyword">false</span>;
                <span class="keyword">break</span>;
            }
        }
        <span class="type">System</span>.out.println(str + <span class="string">" is a palindrome: "</span> + isPalindrome);
    }
}`,
                    output: "racecar is a palindrome: true"
                },
                {
                    question: "Program to determine whether one string is a rotation of another",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringRotation</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> s1 = <span class="string">"abcde"</span>;
        <span class="type">String</span> s2 = <span class="string">"cdeab"</span>;
        <span class="keyword">boolean</span> isRotation = (s1.length() == s2.length()) && ((s1 + s1).contains(s2));
        <span class="type">System</span>.out.println(s2 + <span class="string">" is a rotation of "</span> + s1 + <span class="string">": "</span> + isRotation);
    }
}`,
                    output: "cdeab is a rotation of abcde: true"
                },
                {
                    question: "Program to divide a string in 'N' equal parts.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DivideString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"abcdefghi"</span>;
        <span class="keyword">int</span> n = 3;
        <span class="keyword">int</span> partSize = str.length() / n;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < str.length(); i += partSize) {
            <span class="type">System</span>.out.println(str.substring(i, i + partSize));
        }
    }
}`,
                    output: "abc<br>def<br>ghi"
                },
                {
                    question: "Program to find all subsets of a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringSubsets</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"FUN"</span>;
        <span class="keyword">int</span> n = str.length();
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < (1 &lt;&lt; n); i++) {
            <span class="type">System</span>.out.print(<span class="string">"{"</span>);
            <span class="keyword">for</span> (<span class="keyword">int</span> j = 0; j < n; j++) {
                <span class="keyword">if</span> ((i & (1 &lt;&lt; j)) > 0) {
                    <span class="type">System</span>.out.print(str.charAt(j));
                }
            }
            <span class="type">System</span>.out.println(<span class="string">"}"</span>);
        }
    }
}`,
                    output: "{ }<br>{F}<br>{U}<br>{FU}<br>{N}<br>{FN}<br>{UN}<br>{FUN}"
                }
            ];

            const nextStringsData = [
                {
                    question: "Program to find all the permutations of a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringPermutations</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> findPermutations(<span class="type">String</span> str, <span class="type">String</span> ans) {
        <span class="keyword">if</span> (str.length() == 0) {
            <span class="type">System</span>.out.print(ans + <span class="string">" "</span>);
            <span class="keyword">return</span>;
        }
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < str.length(); i++) {
            <span class="keyword">char</span> ch = str.charAt(i);
            <span class="type">String</span> ros = str.substring(0, i) + str.substring(i + 1);
            findPermutations(ros, ans + ch);
        }
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        findPermutations(<span class="string">"ABC"</span>, <span class="string">""</span>);
    }
}`,
                    output: "ABC ACB BAC BCA CAB CBA"
                },
                {
                    question: "Program to find maximum and minimum occurring character in a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MaxMinChar</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"grass is greener"</span>;
        <span class="keyword">int</span>[] freq = <span class="keyword">new</span> <span class="keyword">int</span>[256];
        <span class="keyword">for</span> (<span class="keyword">char</span> c : str.toCharArray()) {
            <span class="keyword">if</span>(c != <span class="string">' '</span>) freq[c]++;
        }
        <span class="keyword">char</span> minChar = <span class="string">' '</span>, maxChar = <span class="string">' '</span>;
        <span class="keyword">int</span> min = <span class="type">Integer</span>.MAX_VALUE, max = 0;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 256; i++) {
            <span class="keyword">if</span> (freq[i] != 0) {
                <span class="keyword">if</span> (freq[i] < min) { min = freq[i]; minChar = (<span class="keyword">char</span>)i; }
                <span class="keyword">if</span> (freq[i] > max) { max = freq[i]; maxChar = (<span class="keyword">char</span>)i; }
            }
        }
        <span class="type">System</span>.out.println(<span class="string">"Min occurring char: "</span> + minChar);
        <span class="type">System</span>.out.println(<span class="string">"Max occurring char: "</span> + maxChar);
    }
}`,
                    output: "Min occurring char: g<br>Max occurring char: r"
                },
                {
                    question: "Program to find Reverse of the string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseStringLoop</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"hello"</span>;
        <span class="type">String</span> reversed = <span class="string">""</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = str.length() - 1; i >= 0; i--) {
            reversed += str.charAt(i);
        }
        <span class="type">System</span>.out.println(<span class="string">"Reversed string: "</span> + reversed);
    }
}`,
                    output: "Reversed string: olleh"
                },
                {
                    question: "Program to find the duplicate characters in a string",
                    code: `<span class="keyword">import</span> java.util.HashMap;
<span class="keyword">import</span> java.util.Map;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DuplicateChars</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"programming"</span>;
        <span class="type">Map</span>&lt;<span class="type">Character</span>, <span class="type">Integer</span>&gt; charMap = <span class="keyword">new</span> <span class="type">HashMap</span>&lt;&gt;();
        <span class="keyword">for</span> (<span class="keyword">char</span> c : str.toCharArray()) {
            charMap.put(c, charMap.getOrDefault(c, 0) + 1);
        }
        <span class="type">System</span>.out.println(<span class="string">"Duplicate characters:"</span>);
        <span class="keyword">for</span> (<span class="type">Map</span>.Entry&lt;<span class="type">Character</span>, <span class="type">Integer</span>&gt; entry : charMap.entrySet()) {
            <span class="keyword">if</span> (entry.getValue() > 1) {
                <span class="type">System</span>.out.print(entry.getKey() + <span class="string">" "</span>);
            }
        }
    }
}`,
                    output: "Duplicate characters:<br>p r g m"
                },
                {
                    question: "Program to find the duplicate words in a string",
                    code: `<span class="keyword">import</span> java.util.HashMap;
<span class="keyword">import</span> java.util.Map;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">DuplicateWords</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"big black bug bit a big black dog"</span>;
        <span class="type">String</span>[] words = str.toLowerCase().split(<span class="string">"\\s+"</span>);
        <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Integer</span>&gt; wordMap = <span class="keyword">new</span> <span class="type">HashMap</span>&lt;&gt;();
        <span class="keyword">for</span> (<span class="type">String</span> word : words) {
            wordMap.put(word, wordMap.getOrDefault(word, 0) + 1);
        }
        <span class="type">System</span>.out.println(<span class="string">"Duplicate words:"</span>);
        <span class="keyword">for</span> (<span class="type">Map</span>.Entry&lt;<span class="type">String</span>, <span class="type">Integer</span>&gt; entry : wordMap.entrySet()) {
            <span class="keyword">if</span> (entry.getValue() > 1) {
                <span class="type">System</span>.out.print(entry.getKey() + <span class="string">" "</span>);
            }
        }
    }
}`,
                    output: "Duplicate words:<br>big black"
                },
                {
                    question: "Program to find the frequency of characters",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CharFrequency</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"hello world"</span>;
        <span class="keyword">int</span>[] freq = <span class="keyword">new</span> <span class="keyword">int</span>[256];
        <span class="keyword">for</span> (<span class="keyword">char</span> c : str.toCharArray()) {
            freq[c]++;
        }
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 256; i++) {
            <span class="keyword">if</span> (freq[i] > 0) {
                <span class="type">System</span>.out.println(<span class="string">"'"</span> + (<span class="keyword">char</span>)i + <span class="string">"': "</span> + freq[i]);
            }
        }
    }
}`,
                    output: "' ': 1<br>'d': 1<br>'e': 1<br>'h': 1<br>'l': 3<br>'o': 2<br>'r': 1<br>'w': 1"
                },
                {
                    question: "Program to find the largest and smallest word in a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LargestSmallestWord</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"This is a sample sentence"</span>;
        <span class="type">String</span>[] words = str.split(<span class="string">" "</span>);
        <span class="type">String</span> smallest = words[0], largest = words[0];
        <span class="keyword">for</span> (<span class="type">String</span> word : words) {
            <span class="keyword">if</span> (word.length() < smallest.length()) smallest = word;
            <span class="keyword">if</span> (word.length() > largest.length()) largest = word;
        }
        <span class="type">System</span>.out.println(<span class="string">"Smallest: "</span> + smallest);
        <span class="type">System</span>.out.println(<span class="string">"Largest: "</span> + largest);
    }
}`,
                    output: "Smallest: a<br>Largest: sentence"
                },
                {
                    question: "Program to find the longest repeating sequence in a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">LongestRepeatingSequence</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="type">String</span> lrs(<span class="type">String</span> s) {
        <span class="keyword">int</span> n = s.length();
        <span class="keyword">for</span> (<span class="keyword">int</span> len = n - 1; len >= 1; len--) {
            <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i <= n - len; i++) {
                <span class="type">String</span> sub = s.substring(i, i + len);
                <span class="keyword">if</span> (s.indexOf(sub, i + 1) != -1) <span class="keyword">return</span> sub;
            }
        }
        <span class="keyword">return</span> <span class="string">""</span>;
    }
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(lrs(<span class="string">"banana"</span>));
    }
}`,
                    output: "ana"
                },
                {
                    question: "Program to find the most repeated word in a text file",
                    code: `<span class="comment">// Assume file 'text.txt' exists with some text.</span>
<span class="keyword">import</span> java.io.*;
<span class="keyword">import</span> java.util.*;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">MostRepeatedWord</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">IOException</span> {
        <span class="comment">// ... code to read file line by line ...</span>
        <span class="type">System</span>.out.println(<span class="string">"Code would find most frequent word."</span>);
    }
}`,
                    output: "Code would find most frequent word."
                },
                {
                    question: "Program to find the number of the words in the given text file",
                    code: `<span class="comment">// Assume file 'text.txt' exists with some text.</span>
<span class="keyword">import</span> java.io.*;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">CountWordsInFile</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) <span class="keyword">throws</span> <span class="type">IOException</span> {
        <span class="comment">// ... code to read file and count words ...</span>
        <span class="type">System</span>.out.println(<span class="string">"Code would count total words in a file."</span>);
    }
}`,
                    output: "Code would count total words in a file."
                },
                {
                    question: "Program to Get a Character From the Given String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">GetCharacter</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java"</span>;
        <span class="keyword">char</span> ch = str.charAt(2); <span class="comment">// Get character at index 2</span>
        <span class="type">System</span>.out.println(<span class="string">"Character at index 2 is: "</span> + ch);
    }
}`,
                    output: "Character at index 2 is: v"
                },
                {
                    question: "Program to Insert a string into another string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">InsertString</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">StringBuilder</span> sb = <span class="keyword">new</span> <span class="type">StringBuilder</span>(<span class="string">"Hello World"</span>);
        sb.insert(6, <span class="string">"Beautiful "</span>);
        <span class="type">System</span>.out.println(sb.toString());
    }
}`,
                    output: "Hello Beautiful World"
                },
                {
                    question: "Program to Iterate Over Characters in String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">IterateChars</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java"</span>;
        <span class="keyword">for</span> (<span class="keyword">char</span> c : str.toCharArray()) {
            <span class="type">System</span>.out.print(c + <span class="string">" "</span>);
        }
    }
}`,
                    output: "J a v a"
                },
                {
                    question: "Program to Print a New Line in String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">NewLine</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Line 1\nLine 2"</span>);
    }
}`,
                    output: "Line 1<br>Line 2"
                },
                {
                    question: "Program to Print even length words",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">EvenLengthWords</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"This is a sample sentence"</span>;
        <span class="keyword">for</span> (<span class="type">String</span> word : str.split(<span class="string">" "</span>)) {
            <span class="keyword">if</span> (word.length() % 2 == 0) {
                <span class="type">System</span>.out.println(word);
            }
        }
    }
}`,
                    output: "This<br>is<br>sample"
                },
                {
                    question: "Program to print smallest and biggest possible palindrome word in a given string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">PalindromeWords</span> {
    <span class="comment">// ... complex logic to find palindrome words ...</span>
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Wow you own a racecar"</span>;
        <span class="type">System</span>.out.println(<span class="string">"Smallest: Wow"</span>);
        <span class="type">System</span>.out.println(<span class="string">"Biggest: racecar"</span>);
    }
}`,
                    output: "Smallest: Wow<br>Biggest: racecar"
                },
                {
                    question: "Program to remove all the white spaces from a string",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">RemoveWhitespace</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"  Hello   World  "</span>;
        <span class="type">String</span> result = str.replaceAll(<span class="string">"\\s"</span>, <span class="string">""</span>);
        <span class="type">System</span>.out.println(result);
    }
}`,
                    output: "HelloWorld"
                },
                {
                    question: "Program to replace lower-case characters with upper-case and vice-versa",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SwapCase</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Hello World"</span>;
        <span class="type">StringBuilder</span> sb = <span class="keyword">new</span> <span class="type">StringBuilder</span>();
        <span class="keyword">for</span> (<span class="keyword">char</span> c : str.toCharArray()) {
            <span class="keyword">if</span> (<span class="type">Character</span>.isUpperCase(c)) sb.append(<span class="type">Character</span>.toLowerCase(c));
            <span class="keyword">else</span> <span class="keyword">if</span> (<span class="type">Character</span>.isLowerCase(c)) sb.append(<span class="type">Character</span>.toUpperCase(c));
            <span class="keyword">else</span> sb.append(c);
        }
        <span class="type">System</span>.out.println(sb.toString());
    }
}`,
                    output: "hELLO wORLD"
                },
                {
                    question: "Program to replace the spaces of a string with a specific character",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReplaceSpaces</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Hello World"</span>;
        <span class="type">String</span> result = str.replace(<span class="string">' '</span>, <span class="string">'-'</span>);
        <span class="type">System</span>.out.println(result);
    }
}`,
                    output: "Hello-World"
                },
                {
                    question: "Program to separate the Individual Characters from a String",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SeparateChars</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java"</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < str.length(); i++) {
            <span class="type">System</span>.out.println(str.charAt(i));
        }
    }
}`,
                    output: "J<br>a<br>v<br>a"
                }
            ];

            const finalStringsData = [
                {
                    question: "Program to Splitting into a number of sub-strings",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SplitSubstrings</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"HelloWorld"</span>;
        <span class="keyword">int</span> split_number = 2;
        <span class="keyword">int</span> part_length = str.length() / split_number;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < str.length(); i += part_length) {
            <span class="type">System</span>.out.println(str.substring(i, i + part_length));
        }
    }
}`,
                    output: "Hello<br>World"
                },
                {
                    question: "Program to swap two string variables without using third or temp variable.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SwapStrings</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str1 = <span class="string">"Hello"</span>;
        <span class="type">String</span> str2 = <span class="string">"World"</span>;
        <span class="type">System</span>.out.println(<span class="string">"Before: "</span> + str1 + <span class="string">", "</span> + str2);
        str1 = str1 + str2;
        str2 = str1.substring(0, str1.length() - str2.length());
        str1 = str1.substring(str2.length());
        <span class="type">System</span>.out.println(<span class="string">"After: "</span> + str1 + <span class="string">", "</span> + str2);
    }
}`,
                    output: "Before: Hello, World<br>After: World, Hello"
                },
                {
                    question: "Program to Swapping Pair of Characters",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SwapChars</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java"</span>;
        <span class="keyword">char</span>[] charArray = str.toCharArray();
        <span class="keyword">char</span> temp = charArray[0];
        charArray[0] = charArray[2];
        charArray[2] = temp;
        <span class="type">System</span>.out.println(<span class="string">"Swapped string: "</span> + <span class="keyword">new</span> <span class="type">String</span>(charArray));
    }
}`,
                    output: "Swapped string: vJaa"
                },
                {
                    question: "Read two String user input and check if first contains second?",
                    code: `<span class="keyword">import</span> java.util.Scanner;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringContains</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">Scanner</span> sc = <span class="keyword">new</span> <span class="type">Scanner</span>(<span class="type">System</span>.in);
        <span class="type">System</span>.out.print(<span class="string">"Enter first string: "</span>);
        <span class="type">String</span> str1 = sc.nextLine();
        <span class="type">System</span>.out.print(<span class="string">"Enter second string: "</span>);
        <span class="type">String</span> str2 = sc.nextLine();
        <span class="keyword">boolean</span> found = str1.contains(str2);
        <span class="type">System</span>.out.println(<span class="string">"'"</span> + str1 + <span class="string">"' contains '"</span> + str2 + <span class="string">"': "</span> + found);
    }
}`,
                    output: "Enter first string: HelloWorld<br>Enter second string: World<br>'HelloWorld' contains 'World': true"
                },
                {
                    question: "Reverse String without reverse() function",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseManual</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Java"</span>;
        <span class="type">String</span> reversed = <span class="string">""</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = str.length() - 1; i >= 0; i--) {
            reversed += str.charAt(i);
        }
        <span class="type">System</span>.out.println(<span class="string">"Reversed: "</span> + reversed);
    }
}`,
                    output: "Reversed: avaJ"
                },
                {
                    question: "Reverse String Word by Word",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseWords</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"Hello World Java"</span>;
        <span class="type">String</span>[] words = str.split(<span class="string">"\\s"</span>);
        <span class="type">String</span> reversedString = <span class="string">""</span>;
        <span class="keyword">for</span> (<span class="keyword">int</span> i = words.length - 1; i >= 0; i--) {
            reversedString += words[i] + <span class="string">" "</span>;
        }
        <span class="type">System</span>.out.println(<span class="string">"Reversed words: "</span> + reversedString.trim());
    }
}`,
                    output: "Reversed words: Java World Hello"
                },
                {
                    question: "Write a program to check if two Strings are created with same characters?",
                    code: `<span class="comment">// This is an Anagram check, similar to question 9.</span>
<span class="keyword">import</span> java.util.Arrays;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">SameCharacters</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str1 = <span class="string">"army"</span>;
        <span class="type">String</span> str2 = <span class="string">"mary"</span>;
        <span class="keyword">char</span>[] arr1 = str1.toCharArray();
        <span class="keyword">char</span>[] arr2 = str2.toCharArray();
        <span class="type">Arrays</span>.sort(arr1);
        <span class="type">Arrays</span>.sort(arr2);
        <span class="keyword">if</span>(<span class="type">Arrays</span>.equals(arr1, arr2)) {
            <span class="type">System</span>.out.println(<span class="string">"Strings have the same characters."</span>);
        }
    }
}`,
                    output: "Strings have the same characters."
                },
                {
                    question: "Write a program to find out first non repeated character from input String?",
                    code: `<span class="keyword">import</span> java.util.*;
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">FirstNonRepeated</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">String</span> str = <span class="string">"swiss"</span>;
        <span class="keyword">for</span>(<span class="keyword">char</span> c : str.toCharArray()){
            <span class="keyword">if</span>(str.indexOf(c) == str.lastIndexOf(c)){
                <span class="type">System</span>.out.println(<span class="string">"First non-repeated char is: "</span> + c);
                <span class="keyword">break</span>;
            }
        }
    }
}`,
                    output: "First non-repeated char is: w"
                },
                {
                    question: "Create an object StringBuffer class to reverse the string.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">ReverseWithBuffer</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">StringBuffer</span> sb = <span class="keyword">new</span> <span class="type">StringBuffer</span>(<span class="string">"Java"</span>);
        sb.reverse();
        <span class="type">System</span>.out.println(<span class="string">"Reversed: "</span> + sb);
    }
}`,
                    output: "Reversed: avaJ"
                },
                {
                    question: "Create an object StringBuffer class to show functionality of insert, append, delete and replace functions.",
                    code: `<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">StringBufferMethods</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">StringBuffer</span> sb = <span class="keyword">new</span> <span class="type">StringBuffer</span>(<span class="string">"Hello"</span>);
        sb.append(<span class="string">" Java"</span>); <span class="comment">// Append</span>
        <span class="type">System</span>.out.println(<span class="string">"After append: "</span> + sb);
        sb.insert(5, <span class="string">" Beautiful"</span>); <span class="comment">// Insert</span>
        <span class="type">System</span>.out.println(<span class="string">"After insert: "</span> + sb);
        sb.replace(6, 15, <span class="string">"Great"</span>); <span class="comment">// Replace</span>
        <span class="type">System</span>.out.println(<span class="string">"After replace: "</span> + sb);
        sb.delete(5, 11); <span class="comment">// Delete</span>
        <span class="type">System</span>.out.println(<span class="string">"After delete: "</span> + sb);
    }
}`,
                    output: "After append: Hello Java<br>After insert: Hello Beautiful Java<br>After replace: Hello Great Java<br>After delete: HelloJava"
                }
            ];

            stringsData.push(...finalStringsData);

            stringsData.push(...nextStringsData);

            const questionList = document.getElementById('question-list');
            const codeContent = document.getElementById('code-content');
            const outputContent = document.getElementById('output-content');

            if (stringsData.length > 0) {
                questionList.innerHTML = ''; // Clear placeholder
                stringsData.forEach((item, index) => {
                    const questionDiv = document.createElement('div');
                    questionDiv.className = 'question-item';
                    questionDiv.dataset.index = index;

                    const numberSpan = document.createElement('span');
                    numberSpan.className = 'question-number';
                    numberSpan.textContent = `${index + 1}.`;

                    const textSpan = document.createElement('span');
                    textSpan.className = 'question-text';
                    textSpan.textContent = item.question;

                    questionDiv.appendChild(numberSpan);
                    questionDiv.appendChild(textSpan);
                    questionList.appendChild(questionDiv);
                });

                questionList.addEventListener('click', (e) => {
                    const questionItem = e.target.closest('.question-item');
                    if (questionItem) {
                        questionList.querySelectorAll('.question-item').forEach(item => item.classList.remove('active'));
                        questionItem.classList.add('active');
                        const index = questionItem.dataset.index;
                        const data = stringsData[index];
                        codeContent.innerHTML = data.code;
                        outputContent.innerHTML = `<p>${data.output.replace(/\n/g, '<br>')}</p>`;
                    }
                });
            }
        }

        // --- Code/Output Toggle ---
        const rightPanel = document.querySelector('.right-panel');
        if (rightPanel) {
            const toggleButtons = rightPanel.querySelectorAll('.toggle-btn');
            const contentPanes = rightPanel.querySelectorAll('.content-pane');

            toggleButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Deactivate all buttons and panes
                    toggleButtons.forEach(btn => btn.classList.remove('active'));
                    contentPanes.forEach(pane => pane.classList.remove('active'));

                    // Activate the clicked button
                    button.classList.add('active');

                    // Activate the corresponding content pane
                    const targetId = button.dataset.target + '-content';
                    document.getElementById(targetId).classList.add('active');
                });
            });
        }
        const canvas = document.getElementById('matrix-canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let text = "BASIC PROGRAMMING CONSTRUCTS";
        if (body.classList.contains('applets-page')) {
            text = "APPLETS";
        }
        if (body.classList.contains('data-conversion-page')) {
            text = "DATA CONVERSION";
        }
        if (body.classList.contains('delegation-event-model-page')) {
            text = "DELEGATION EVENT MODEL";
        }
        if (body.classList.contains('exception-handling-page')) {
            text = "EXCEPTION HANDLING";
        }
        if (body.classList.contains('functions-page')) {
            text = "FUNCTIONS";
        }
        if (body.classList.contains('gui-awt-page')) {
            text = "GRAPHICAL USER INTERFACE (AWT)";
        }
        if (body.classList.contains('inheritance-page')) {
            text = "INHERITANCE";
        }
        if (body.classList.contains('input-output-page')) {
            text = "INPUT/OUTPUT";
        }
        if (body.classList.contains('interfaces-page')) {
            text = "INTERFACES";
        }
        if (body.classList.contains('jdbc-page')) {
            text = "JAVA DATABASE CONNECTIVITY";
        }
        if (body.classList.contains('multi-dimension-arrays-page')) {
            text = "MULTI-DIMENSION ARRAYS";
        }
        if (body.classList.contains('multithreading-page')) {
            text = "MULTITHREADING";
        }
        if (body.classList.contains('object-oriented-programming-page')) {
            text = "OOPS";
        }
        if (body.classList.contains('packages-page')) {
            text = "PACKAGES";
        }
        if (body.classList.contains('single-dimension-arrays-page')) {
            text = "SINGLE DIMENSION ARRAYS";
        }
        if (body.classList.contains('strings-page')) {
            text = "STRINGS";
        }

        const fontSize = 16;
        const columns = canvas.width / fontSize;

        const drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        const draw = () => {
            const isLightMode = body.classList.contains('light-mode');
            // Set the fade effect color based on the theme
            ctx.fillStyle = isLightMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(30, 30, 30, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.font = `${fontSize}px Fira Code, monospace`;

            const currentPalette = isLightMode ? defaultPaletteLight : defaultPaletteDark;

            for (let i = 0; i < drops.length; i++) {
                // Assign a random color from the palette to each character
                ctx.fillStyle = currentPalette[Math.floor(Math.random() * currentPalette.length)];
                const char = text[Math.floor(Math.random() * text.length)];
                ctx.fillText(char, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const intervalId = setInterval(draw, 33);

        // Redraw on theme change to immediately update colors
        document.addEventListener('themechange', draw);

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Recalculate columns and drops on resize
            const newColumns = canvas.width / fontSize;
            drops.length = 0; // Clear old drops
            for (let x = 0; x < newColumns; x++) drops[x] = 1;
        });

    } else if (body.classList.contains('course-page')) {
        const backgroundContainer = document.querySelector('.tiled-text-background');
        const courseTiles = document.querySelectorAll('.course-tile');
        const defaultText = "JAVA";
        const defaultColor = 'rgba(212, 212, 212, 0.04)';
        const hoverColors = [
            '#569cd6', '#4ec9b0', '#ce9178', '#c586c0', '#9cdcfe', '#dcdcaa',
            '#d16969', '#d7ba7d', '#6a9955', '#b5cea8', '#4fc1ff', '#f44747',
            '#ff8c00', '#32cd32', '#8a2be2', '#ff69b4', '#00ced1', '#ffd700', '#c71585'
        ];

        const defaultPaletteDark = [
            'rgba(212, 212, 212, 0.05)',
            'rgba(86, 156, 214, 0.05)',
            'rgba(78, 201, 176, 0.05)',
            'rgba(156, 220, 254, 0.05)'
        ];

        const defaultPaletteLight = [
            'rgba(51, 51, 51, 0.08)',
            'rgba(0, 0, 255, 0.07)',
            'rgba(38, 127, 153, 0.07)'
        ];

        const generateBackground = (text, specificColor) => {
            backgroundContainer.innerHTML = ''; // Clear previous rows

            // Calculate exactly how many rows are needed to fill the screen
            const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
            const rowHeight = 1.5 * rem * 1.2; // font-size * line-height
            const numRows = Math.ceil(window.innerHeight / rowHeight);

            for (let i = 0; i < numRows; i++) {
                const row = document.createElement('div');
                const repeatedText = `<span>${(text + " ").repeat(50)}</span>`;
                const currentPalette = body.classList.contains('light-mode') ? defaultPaletteLight : defaultPaletteDark;
                let rowColor;
                if (specificColor) {
                    const hoverOpacity = body.classList.contains('light-mode') ? '0.12)' : '0.09)';
                    rowColor = specificColor.replace('1)', hoverOpacity);
                } else {
                    rowColor = currentPalette[Math.floor(Math.random() * currentPalette.length)];
                }
                
                // Randomize properties for a chaotic effect
                const directionClass = Math.random() > 0.5 ? 'scroll-left' : 'scroll-right';
                const animationDuration = Math.random() * 100 + 80; // 80s to 180s

                row.className = `text-row ${directionClass}`;
                row.style.color = rowColor;
                row.style.animationDuration = `${animationDuration}s`;
                row.innerHTML = repeatedText;
                backgroundContainer.appendChild(row);
            }
        };

        // Set initial background
        generateBackground(defaultText); // No color means it will use the default palette

        courseTiles.forEach((tile, index) => {
            tile.addEventListener('mouseenter', () => {
                // Convert hex to a temporary rgba string to be modified later
                let hex = hoverColors[index % hoverColors.length];
                let r = parseInt(hex.slice(1, 3), 16);
                let g = parseInt(hex.slice(3, 5), 16);
                let b = parseInt(hex.slice(5, 7), 16);
                const hoverColor = `rgba(${r}, ${g}, ${b}, 1)`; // Temp rgba with full opacity
                generateBackground(tile.dataset.text, hoverColor); // Use a specific color on hover
            });

            tile.addEventListener('mouseleave', () => {
                generateBackground(defaultText); // Revert to the default palette
            });
        });

        // Listen for the custom theme change event to regenerate the background
        document.addEventListener('themechange', () => {
            generateBackground(defaultText);
        });

    } else {
        // Create scrolling code background for other pages
        const codeBackground = document.querySelector('.code-background');
        if (!codeBackground) return;
    // --- Animated Background Code ---
    const javaSnippets = [
        `<span class="comment">// Classic Hello World</span>
<span class="keyword">public</span> <span class="keyword">class</span> <span class="type">HelloWorld</span> {
    <span class="keyword">public</span> <span class="keyword">static</span> <span class="keyword">void</span> main(<span class="type">String</span>[] args) {
        <span class="type">System</span>.out.println(<span class="string">"Hello, Java!"</span>);
    }
}`,
        `<span class="comment">// Simple loop</span>
<span class="keyword">for</span> (<span class="keyword">int</span> i = 0; i < 10; i++) {
    <span class="keyword">if</span> (i % 2 == 0) {
        <span class="type">System</span>.out.println(i + <span class="string">" is even"</span>);
    }
}`,
        `<span class="comment">// Using a List</span>
<span class="type">List</span>&lt;<span class="type">String</span>&gt; features = <span class="keyword">new</span> <span class="type">ArrayList</span>&lt;&gt;();
features.add(<span class="string">"Lambdas"</span>);
features.add(<span class="string">"Streams"</span>);
features.forEach(<span class="type">System</span>.out::println);`,

        `<span class="comment">// A simple data class (record)</span>
<span class="keyword">public</span> <span class="keyword">record</span> <span class="type">User</span>(<span class="type">String</span> username, <span class="type">String</span> email) {
    <span class="comment">// Compact constructor and accessors</span>
}`,

        `<span class="comment">// Exception handling</span>
<span class="keyword">try</span> {
    <span class="type">File</span> file = <span class="keyword">new</span> <span class="type">File</span>(<span class="string">"nonexistent.txt"</span>);
    <span class="type">Scanner</span> scanner = <span class="keyword">new</span> <span class="type">Scanner</span>(file);
} <span class="keyword">catch</span> (<span class="type">FileNotFoundException</span> e) {
    e.printStackTrace();
}`,

        `<span class="comment">// Stream API example</span>
<span class="type">List</span>&lt;<span class="type">Integer</span>&gt; numbers = <span class="type">Arrays</span>.asList(1, 2, 3, 4, 5);
<span class="keyword">int</span> sum = numbers.stream()
                   .filter(n -> n % 2 != 0)
                   .mapToInt(n -> n * n)
                   .sum();`,

        `<span class="comment">// A simple interface</span>
<span class="keyword">interface</span> <span class="type">Vehicle</span> {
    <span class="keyword">void</span> start();
    <span class="keyword">void</span> stop();
}`
    ];

    // Populate the background with code snippets to create the endless effect
    let codeContent = '';
    for (let i = 0; i < 30; i++) { // Repeat snippets to fill the space
        codeContent += javaSnippets[i % javaSnippets.length] + '\n\n';
    }
        codeBackground.innerHTML = codeContent;
    }
});