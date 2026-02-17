# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content).

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**

In JavaScript, a function like fetch() is asynchronous, which means it starts a task such as requesting data from the internet and then immediately lets the rest of the program continue running instead of waiting for the task to finish. This is important because many operations are slow compared to the speed of the CPU, and if JavaScript waited for each one to complete, websites and apps would freeze and feel unresponsive. Asynchronous code allows JavaScript, even though it runs on a single thread, to stay fast and responsive while slow operations happen in the background and return their results later.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**

A GET request is used to retrieve data from a server, while a POST request is used to send data to a server to create or change something. GET requests are read only and do not modify server data, and they usually include parameters in the URL. For example, when you search for a video on YouTube or load your Instagram feed, the app is likely making GET requests to fetch posts and user data. POST requests send data in the request body and are used when something needs to be stored or updated on the server. For example, when you log in to a website, submit a form, post a tweet, or create a new account, the browser sends a POST request with your username, password, or form data so the server can process and save it.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

Vite is a tool that helps you start and run a modern frontend project really fast. When you build a website with React, Vue, or plain JavaScript, the browser needs many files, and older tools can take a long time to start and refresh when you change code. Vite solves this by loading files in a smarter way and using very fast tools behind the scenes, so your project starts almost instantly and updates in real time when you save changes. For a beginner, you can think of Vite as a faster and simpler way to set up a coding project compared to older setups. Alternatives are tools like Webpack, Parcel, and frameworks like Next.js, but Vite is popular because it is easy and super fast.
