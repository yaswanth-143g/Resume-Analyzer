const QUESTION_BANK = {
  dsa: {
    beginner: [
      {
        question: "What is a data structure?",
        options: [
          "A programming language",
          "A way to store and organize data",
          "A type of processor",
          "An operating system"
        ],
        answer: 1
      },
      {
        question: "Which data structure follows LIFO?",
        options: ["Queue", "Stack", "Array", "Tree"],
        answer: 1
      },
      {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1
      },
      {
        question: "Which of the following is a linear data structure?",
        options: ["Tree", "Graph", "Array", "Heap"],
        answer: 2
      },
      {
        question: "What is the time complexity of linear search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 2
      },
      {
        question: "Which data structure is used in recursion?",
        options: ["Queue", "Stack", "Array", "Graph"],
        answer: 1
      },
      {
        question: "Which operation adds an element to a stack?",
        options: ["Pop", "Peek", "Push", "Insert"],
        answer: 2
      },
      {
        question: "Which operation removes an element from a stack?",
        options: ["Push", "Pop", "Peek", "Add"],
        answer: 1
      },
      {
        question: "Which data structure is best for implementing BFS?",
        options: ["Stack", "Queue", "Array", "Linked List"],
        answer: 1
      },
      {
        question: "Which data structure is best for implementing DFS?",
        options: ["Queue", "Stack", "Array", "Heap"],
        answer: 1
      },
      {
        question: "Which of the following allows dynamic memory allocation?",
        options: ["Array", "Linked List", "Stack (static)", "Matrix"],
        answer: 1
      },
      {
        question: "Which traversal gives sorted output in BST?",
        options: ["Preorder", "Postorder", "Inorder", "Level order"],
        answer: 2
      },
      {
        question: "What is the maximum number of children in a binary tree node?",
        options: ["1", "2", "3", "Unlimited"],
        answer: 1
      },
      {
        question: "Which data structure uses nodes and pointers?",
        options: ["Array", "Linked List", "Matrix", "Stack (static)"],
        answer: 1
      },
      {
        question: "Which search algorithm requires sorted data?",
        options: ["Linear Search", "Binary Search", "Depth First Search", "BFS"],
        answer: 1
      },
      {
        question: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        answer: 1
      },
      {
        question: "Which of the following is a non-linear data structure?",
        options: ["Array", "Stack", "Tree", "Queue"],
        answer: 2
      },
      {
        question: "Which data structure is used for parentheses matching?",
        options: ["Queue", "Stack", "Array", "Tree"],
        answer: 1
      },
      {
        question: "Which of the following is NOT a tree traversal method?",
        options: ["Inorder", "Preorder", "Postorder", "Sideorder"],
        answer: 3
      },
      {
        question: "What is the worst case time complexity of accessing an element in an array?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        answer: 0
      },
      {
        question: "Which data structure stores elements in contiguous memory?",
        options: ["Linked List", "Tree", "Array", "Graph"],
        answer: 2
      },
      {
        question: "Which data structure is used in priority scheduling?",
        options: ["Stack", "Queue", "Priority Queue", "Array"],
        answer: 2
      },
      {
        question: "Which of the following is an example of non-primitive data type?",
        options: ["int", "float", "Array", "char"],
        answer: 2
      },
      {
        question: "Which operation is used to view the top element of a stack?",
        options: ["Push", "Pop", "Peek", "Insert"],
        answer: 2
      },
      {
        question: "What is the height of a tree with only one node?",
        options: ["0", "1", "2", "Undefined"],
        answer: 0
      }
    ], intermediate: [
      {
        question: "What is the worst-case time complexity of QuickSort?",
        options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
        answer: 1,
        explanation: "Worst case occurs when pivot selection is poor, giving O(n²)."
      },
      {
        question: "Which traversal of a BST gives sorted output?",
        options: ["Preorder", "Postorder", "Inorder", "Level Order"],
        answer: 2,
        explanation: "Inorder traversal of BST produces sorted output."
      },
      {
        question: "What data structure is used for BFS?",
        options: ["Stack", "Queue", "Heap", "Tree"],
        answer: 1,
        explanation: "BFS uses a queue to explore nodes level by level."
      },
      {
        question: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
        answer: 1,
        explanation: "Binary search halves the search space each time."
      },
      {
        question: "Which sorting algorithm is stable?",
        options: ["QuickSort", "HeapSort", "MergeSort", "SelectionSort"],
        answer: 2,
        explanation: "MergeSort maintains relative order of equal elements."
      },
      {
        question: "What is the space complexity of MergeSort?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 2,
        explanation: "MergeSort requires extra array space of size n."
      },
      {
        question: "Which data structure is used in recursion?",
        options: ["Queue", "Heap", "Stack", "Graph"],
        answer: 2,
        explanation: "Function calls are stored in the call stack."
      },
      {
        question: "What is the height of a balanced BST with n nodes?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
        answer: 1,
        explanation: "Balanced BST height is logarithmic."
      },
      {
        question: "Which algorithm is used to detect cycles in a graph?",
        options: ["BFS", "DFS", "Binary Search", "Dijkstra"],
        answer: 1,
        explanation: "DFS with visited tracking helps detect cycles."
      },
      {
        question: "What is the time complexity of inserting into a heap?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        answer: 2,
        explanation: "Heap insertion takes logarithmic time."
      },
      {
        question: "Which data structure is best for implementing LIFO?",
        options: ["Queue", "Stack", "Array", "Graph"],
        answer: 1,
        explanation: "Stack follows Last In First Out."
      },
      {
        question: "Which algorithm finds shortest path in weighted graph?",
        options: ["DFS", "BFS", "Dijkstra", "Bubble Sort"],
        answer: 2,
        explanation: "Dijkstra’s algorithm finds shortest path with weights."
      },
      {
        question: "Which sorting algorithm has average O(n log n)?",
        options: ["Bubble Sort", "QuickSort", "Selection Sort", "Insertion Sort"],
        answer: 1,
        explanation: "QuickSort average case is O(n log n)."
      },
      {
        question: "What is a complete binary tree?",
        options: [
          "All nodes have two children",
          "All levels are filled except possibly last",
          "Only one child per node",
          "No leaf nodes"
        ],
        answer: 1,
        explanation: "Complete binary tree fills levels left to right."
      },
      {
        question: "Which traversal uses a queue?",
        options: ["Inorder", "Preorder", "Postorder", "Level Order"],
        answer: 3,
        explanation: "Level order traversal uses a queue."
      },
      {
        question: "What is collision in hashing?",
        options: [
          "Two keys map to same index",
          "Key not found",
          "Hash table overflow",
          "Duplicate array"
        ],
        answer: 0,
        explanation: "Collision happens when two keys hash to same slot."
      },
      {
        question: "Which data structure supports fast insertion and deletion at both ends?",
        options: ["Array", "Stack", "Deque", "Heap"],
        answer: 2,
        explanation: "Deque allows operations at both ends."
      },
      {
        question: "What is the time complexity of deleting from linked list (given node)?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        answer: 0,
        explanation: "Deletion is constant time if node reference is known."
      },
      {
        question: "Which algorithm is divide and conquer?",
        options: ["MergeSort", "Linear Search", "Bubble Sort", "BFS"],
        answer: 0,
        explanation: "MergeSort divides array into halves."
      },
      {
        question: "Which structure is used for priority scheduling?",
        options: ["Queue", "Stack", "Priority Queue", "Array"],
        answer: 2,
        explanation: "Priority Queue handles tasks based on priority."
      },
      {
        question: "What is the average time complexity of HashMap search?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: 2,
        explanation: "HashMap provides constant time lookup on average."
      },
      {
        question: "Which graph algorithm uses greedy approach?",
        options: ["DFS", "BFS", "Dijkstra", "Binary Search"],
        answer: 2,
        explanation: "Dijkstra uses greedy selection of minimum distance."
      },
      {
        question: "What is the best case time complexity of Insertion Sort?",
        options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"],
        answer: 0,
        explanation: "Best case occurs when array is already sorted."
      },
      {
        question: "Which data structure is used in undo/redo operations?",
        options: ["Queue", "Stack", "Heap", "Tree"],
        answer: 1,
        explanation: "Stack helps track operations in LIFO order."
      },
      {
        question: "What is the maximum number of nodes in a binary tree of height h?",
        options: ["2^h - 1", "h^2", "2h", "h log h"],
        answer: 0,
        explanation: "Maximum nodes in binary tree = 2^h - 1."
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Implement LRU Cache with get() and put() operations.",
          marks: 10,
          constraints: [
            "Time complexity must be O(1) for both operations.",
            "Use HashMap + Doubly Linked List.",
            "Do not use built-in LRU libraries."
          ],
          sampleInput: [
            "LRUCache(2)",
            "put(1,1)",
            "put(2,2)",
            "get(1)",
            "put(3,3)",
            "get(2)"
          ],
          sampleOutput: [
            "null",
            "null",
            "null",
            "1",
            "null",
            "-1"
          ]
        },
        {
          question: "Find the median of two sorted arrays.",
          marks: 10,
          constraints: [
            "Time complexity must be O(log(min(n,m))).",
            "Do not merge the arrays.",
            "Arrays are already sorted."
          ],
          sampleInput: {
            nums1: [1, 3],
            nums2: [2]
          },
          sampleOutput: 2.0
        },
        {
          question: "Serialize and Deserialize a Binary Tree.",
          marks: 10,
          constraints: [
            "Time complexity should be O(n).",
            "Tree may contain null values.",
            "Output should reconstruct exact same tree."
          ],
          sampleInput: "[1,2,3,null,null,4,5]",
          sampleOutput: "[1,2,3,null,null,4,5]"
        },
        {
          question: "Find the longest substring without repeating characters.",
          marks: 8,
          constraints: [
            "Use sliding window technique.",
            "Time complexity must be O(n).",
            "Avoid nested loops."
          ],
          sampleInput: "abcabcbb",
          sampleOutput: 3
        },
        {
          question: "Detect cycle in a directed graph.",
          marks: 8,
          constraints: [
            "Use DFS with recursion stack.",
            "Graph represented using adjacency list.",
            "Time complexity O(V + E)."
          ],
          sampleInput: {
            vertices: 4,
            edges: [[0, 1], [1, 2], [2, 0], [2, 3]]
          },
          sampleOutput: true
        }
      ]
    }
  },
  ml: {
    beginner: [
      {
        question: "What is Machine Learning?",
        options: [
          "A way to clean data",
          "A form of database management",
          "A subset of AI that enables systems to learn from data",
          "Writing code manually"
        ],
        answer: 2,
        explanation: "Machine Learning is a subset of AI that allows systems to learn patterns from data."
      },
      {
        question: "Which of the following is not a type of machine learning?",
        options: [
          "Supervised",
          "Unsupervised",
          "Reinforcement",
          "Constructive"
        ],
        answer: 3,
        explanation: "Constructive is not a recognized type of machine learning."
      },
      {
        question: "What is the first step in a machine learning workflow?",
        options: [
          "Model selection",
          "Data collection",
          "Hyperparameter tuning",
          "Visualization"
        ],
        answer: 1,
        explanation: "Data collection is the first step before building a model."
      },
      {
        question: "Which type of data does machine learning rely on?",
        options: [
          "Static data only",
          "Historical and real-time data",
          "Only structured data",
          "Only images and videos"
        ],
        answer: 1,
        explanation: "ML models can use both historical and real-time data."
      },
      {
        question: "In machine learning, what is 'training data'?",
        options: [
          "Data used to fine-tune parameters",
          "Data used to test accuracy",
          "Data used to build the model",
          "Data stored in memory"
        ],
        answer: 2,
        explanation: "Training data is used to train and build the model."
      },
      {
        question: "Which of the following is the main goal of machine learning?",
        options: [
          "Extracting data",
          "Automating decision making",
          "Encrypting data",
          "Storing large volumes of data"
        ],
        answer: 1,
        explanation: "ML automates decision making based on learned patterns."
      },
      {
        question: "Which term refers to an ML system improving over time without being explicitly programmed?",
        options: [
          "Static coding",
          "Hardcoded loops",
          "Learning",
          "Debugging"
        ],
        answer: 2,
        explanation: "Learning means improving performance from experience."
      },
      {
        question: "Which of the following is a supervised learning task?",
        options: [
          "Clustering",
          "Classification",
          "Association Rule Mining",
          "Dimensionality Reduction"
        ],
        answer: 1,
        explanation: "Classification is a supervised learning task."
      },
      {
        question: "What is the target in supervised learning?",
        options: [
          "Not needed",
          "A label or output variable",
          "A cluster center",
          "A distance function"
        ],
        answer: 1,
        explanation: "Supervised learning requires labeled output."
      },
      {
        question: "Regression tasks are used to:",
        options: [
          "Predict classes",
          "Reduce dimensionality",
          "Predict continuous values",
          "Count categories"
        ],
        answer: 2,
        explanation: "Regression predicts continuous numeric values."
      },
      {
        question: "Which algorithm is used for classification tasks?",
        options: [
          "K-Means",
          "Linear Regression",
          "Decision Tree",
          "PCA"
        ],
        answer: 2,
        explanation: "Decision Trees are commonly used for classification."
      },
      {
        question: "Which one is a linear model?",
        options: [
          "SVM with RBF kernel",
          "Naive Bayes",
          "Logistic Regression",
          "Random Forest"
        ],
        answer: 2,
        explanation: "Logistic Regression is a linear model."
      },
      {
        question: "In supervised learning, accuracy is used to:",
        options: [
          "Increase runtime",
          "Evaluate model performance",
          "Sort the data",
          "Encrypt the dataset"
        ],
        answer: 1,
        explanation: "Accuracy measures how well the model performs."
      },
      {
        question: "What is the main disadvantage of supervised learning?",
        options: [
          "Needs a large amount of unlabeled data",
          "Cannot handle real-time data",
          "Requires labeled data",
          "Needs GPU always"
        ],
        answer: 2,
        explanation: "Supervised learning requires labeled data which can be costly."
      },
      {
        question: "What is the primary goal of unsupervised learning?",
        options: [
          "Predict outcomes",
          "Find patterns and groupings",
          "Optimize weights",
          "Generate code"
        ],
        answer: 1,
        explanation: "Unsupervised learning finds hidden patterns in data."
      },
      {
        question: "Which of these is an unsupervised learning algorithm?",
        options: [
          "K-Means",
          "Decision Trees",
          "SVM",
          "Logistic Regression"
        ],
        answer: 0,
        explanation: "K-Means is a clustering (unsupervised) algorithm."
      },
      {
        question: "What is clustering?",
        options: [
          "Predicting labels",
          "Dividing data into categories",
          "Grouping data points based on similarity",
          "Sorting variables"
        ],
        answer: 2,
        explanation: "Clustering groups similar data points together."
      },
      {
        question: "Which of the following is not a clustering algorithm?",
        options: [
          "K-Means",
          "DBSCAN",
          "PCA",
          "Hierarchical Clustering"
        ],
        answer: 2,
        explanation: "PCA is used for dimensionality reduction."
      },
      {
        question: "Dimensionality reduction is used for:",
        options: [
          "Clustering",
          "Visualization and performance improvement",
          "Hyperparameter tuning",
          "Regression"
        ],
        answer: 1,
        explanation: "Reducing dimensions improves visualization and performance."
      },
      {
        question: "Principal Component Analysis (PCA) helps with:",
        options: [
          "Classification",
          "Feature selection",
          "Dimensionality reduction",
          "Regression"
        ],
        answer: 2,
        explanation: "PCA reduces the number of features."
      },
      {
        question: "Association rule mining is used to:",
        options: [
          "Train models",
          "Discover relationships between variables",
          "Predict categories",
          "Normalize datasets"
        ],
        answer: 1,
        explanation: "Association rule mining finds relationships between items."
      },
      {
        question: "What does a confusion matrix measure?",
        options: [
          "Model runtime",
          "Misclassification",
          "Execution cost",
          "Correlation"
        ],
        answer: 1,
        explanation: "Confusion matrix shows correct and incorrect predictions."
      },
      {
        question: "Precision is defined as:",
        options: [
          "TP / (TP + FP)",
          "TP / (TP + FN)",
          "(TP + TN) / Total",
          "FP / Total"
        ],
        answer: 0,
        explanation: "Precision = True Positives / (True Positives + False Positives)."
      },
      {
        question: "What is the ROC curve used for?",
        options: [
          "Measuring variance",
          "Evaluating binary classification models",
          "Finding clusters",
          "Scaling values"
        ],
        answer: 1,
        explanation: "ROC curve evaluates performance of binary classifiers."
      },
      {
        question: "Which metric is ideal for imbalanced datasets?",
        options: [
          "Accuracy",
          "Recall",
          "F1 Score",
          "MAE"
        ],
        answer: 2,
        explanation: "F1 Score balances precision and recall for imbalanced data."
      }
    ], intermediate: [
      {
        question: "MAE stands for:",
        options: [
          "Mean Absolute Error",
          "Mean Accuracy Estimation",
          "Maximum Accuracy Estimate",
          "Model Average Estimation"
        ],
        answer: 0,
        explanation: "MAE measures average absolute difference between predicted and actual values."
      },
      {
        question: "R-squared value is used in:",
        options: ["Classification", "Regression", "Clustering", "NLP"],
        answer: 1,
        explanation: "R-squared measures goodness of fit in regression models."
      },
      {
        question: "Cross-validation helps to:",
        options: [
          "Increase dataset",
          "Estimate model generalization",
          "Store output",
          "Encrypt labels"
        ],
        answer: 1,
        explanation: "Cross-validation evaluates how well a model generalizes to unseen data."
      },
      {
        question: "Overfitting occurs when:",
        options: [
          "Model performs well on new data",
          "Model is simple",
          "Model memorizes training data",
          "Dataset is large"
        ],
        answer: 2,
        explanation: "Overfitting happens when model learns noise from training data."
      },
      {
        question: "Underfitting leads to:",
        options: [
          "Poor training and test accuracy",
          "High test accuracy",
          "High variance",
          "Large confusion matrix"
        ],
        answer: 0,
        explanation: "Underfitting occurs when model is too simple."
      },
      {
        question: "Which technique helps prevent overfitting?",
        options: [
          "Increasing learning rate",
          "Cross-validation",
          "Using small datasets",
          "Ignoring outliers"
        ],
        answer: 1,
        explanation: "Cross-validation helps detect and reduce overfitting."
      },
      {
        question: "Which of these is a regularization technique?",
        options: [
          "Feature scaling",
          "L1 and L2",
          "Dropout",
          "Binning"
        ],
        answer: 1,
        explanation: "L1 and L2 are common regularization methods."
      },
      {
        question: "Dropout is used in:",
        options: [
          "Clustering",
          "Deep Learning",
          "Regression",
          "Association mining"
        ],
        answer: 1,
        explanation: "Dropout is a deep learning regularization technique."
      },
      {
        question: "High variance means:",
        options: [
          "Underfitting",
          "Data leakage",
          "Overfitting",
          "Noise"
        ],
        answer: 2,
        explanation: "High variance indicates overfitting."
      },
      {
        question: "Bias is related to:",
        options: [
          "Overfitting",
          "Underfitting",
          "Hyperparameter tuning",
          "Gradient clipping"
        ],
        answer: 1,
        explanation: "High bias usually causes underfitting."
      },
      {
        question: "Which algorithm is best for predicting a continuous numerical value?",
        options: [
          "K-Means",
          "Linear Regression",
          "Naive Bayes",
          "Decision Tree (Classifier)"
        ],
        answer: 1,
        explanation: "Linear Regression predicts continuous values."
      },
      {
        question: "Which algorithm is known for using 'if-else' logic?",
        options: [
          "Logistic Regression",
          "Decision Tree",
          "K-Means",
          "SVM"
        ],
        answer: 1,
        explanation: "Decision Trees split data using conditional logic."
      },
      {
        question: "SVM stands for:",
        options: [
          "Sequential Vector Machine",
          "Sample Variance Model",
          "Support Vector Machine",
          "Supervised Variable Model"
        ],
        answer: 2,
        explanation: "SVM stands for Support Vector Machine."
      },
      {
        question: "Random Forest is an ensemble of:",
        options: [
          "Neural Networks",
          "Logistic Models",
          "Decision Trees",
          "Linear Equations"
        ],
        answer: 2,
        explanation: "Random Forest combines multiple decision trees."
      },
      {
        question: "KNN stands for:",
        options: [
          "Kernel Neural Network",
          "K-Nearest Neighbors",
          "Key Numeric Network",
          "Known Node Network"
        ],
        answer: 1,
        explanation: "KNN stands for K-Nearest Neighbors."
      },
      {
        question: "What is a hyperparameter in ML?",
        options: [
          "A type of label",
          "A fixed setting like learning rate or tree depth",
          "Output of the model",
          "An evaluation metric"
        ],
        answer: 1,
        explanation: "Hyperparameters are predefined settings before training."
      },
      {
        question: "Which ML model is commonly used in spam email classification?",
        options: [
          "Linear Regression",
          "K-Means",
          "Naive Bayes",
          "PCA"
        ],
        answer: 2,
        explanation: "Naive Bayes works well for text classification."
      },
      {
        question: "Feature engineering is the process of:",
        options: [
          "Scaling predictions",
          "Creating new input features from raw data",
          "Optimizing model weights",
          "Visualizing loss functions"
        ],
        answer: 1,
        explanation: "Feature engineering creates useful input variables."
      },
      {
        question: "One-Hot Encoding is used for:",
        options: [
          "Normalizing numerical values",
          "Splitting data",
          "Converting categorical variables",
          "Creating histograms"
        ],
        answer: 2,
        explanation: "One-Hot Encoding converts categorical data into binary vectors."
      },
      {
        question: "What is feature scaling?",
        options: [
          "Dropping rows with missing values",
          "Reducing model complexity",
          "Rescaling features to a standard range",
          "Balancing class labels"
        ],
        answer: 2,
        explanation: "Feature scaling standardizes feature values."
      },
      {
        question: "Which method is used to handle missing values?",
        options: [
          "PCA",
          "KNN",
          "Imputation",
          "Normalization"
        ],
        answer: 2,
        explanation: "Imputation fills missing values with estimates."
      },
      {
        question: "Feature selection helps with:",
        options: [
          "Removing irrelevant features",
          "Increasing data noise",
          "Decreasing accuracy",
          "Encoding labels"
        ],
        answer: 0,
        explanation: "Feature selection removes unnecessary features."
      },
      {
        question: "A correlation matrix is used to:",
        options: [
          "Evaluate model performance",
          "Tune hyperparameters",
          "Identify relationships between features",
          "Predict outcomes"
        ],
        answer: 2,
        explanation: "Correlation matrix shows relationships between variables."
      },
      {
        question: "Polynomial features are created to:",
        options: [
          "Normalize data",
          "Increase complexity for better fit",
          "Reduce dimensionality",
          "Visualize clusters"
        ],
        answer: 1,
        explanation: "Polynomial features increase model flexibility."
      },
      {
        question: "Which Python library is used primarily for machine learning?",
        options: [
          "NumPy",
          "Pandas",
          "scikit-learn",
          "Flask"
        ],
        answer: 2,
        explanation: "Scikit-learn provides machine learning algorithms."
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Implement Linear Regression from scratch using Gradient Descent (without using scikit-learn).",
          marks: 10,
          constraints: [
            "Use only NumPy.",
            "Implement cost function (MSE).",
            "Update weights using gradient descent.",
            "Show loss decreasing over iterations."
          ],
          sampleInput: {
            X: [1, 2, 3, 4, 5],
            y: [2, 4, 6, 8, 10],
            learning_rate: 0.01,
            epochs: 1000
          },
          sampleOutput: "Weights close to [2], Loss near 0"
        },
        {
          question: "Build a Logistic Regression classifier from scratch for binary classification.",
          marks: 12,
          constraints: [
            "Implement sigmoid function.",
            "Use gradient descent for optimization.",
            "Calculate accuracy manually.",
            "Do not use sklearn LogisticRegression."
          ],
          sampleInput: {
            X: [[1, 2], [2, 3], [3, 4]],
            y: [0, 0, 1]
          },
          sampleOutput: "Model predicts class labels with accuracy > 80%"
        },
        {
          question: "Implement K-Means clustering algorithm from scratch.",
          marks: 12,
          constraints: [
            "Randomly initialize centroids.",
            "Assign points to nearest centroid using Euclidean distance.",
            "Update centroids iteratively.",
            "Stop when centroids converge."
          ],
          sampleInput: {
            k: 2,
            points: [[1, 2], [2, 3], [8, 8], [9, 9]]
          },
          sampleOutput: "Two clusters formed with correct centroids"
        },
        {
          question: "Perform k-Fold Cross Validation manually on a dataset.",
          marks: 10,
          constraints: [
            "Split dataset into k folds.",
            "Train model on k-1 folds and test on remaining fold.",
            "Compute average accuracy.",
            "Do not use cross_val_score."
          ],
          sampleInput: {
            k: 5,
            dataset_size: 100
          },
          sampleOutput: "Average validation accuracy displayed"
        },
        {
          question: "Build a Neural Network with one hidden layer using NumPy.",
          marks: 15,
          constraints: [
            "Implement forward propagation.",
            "Use ReLU or Sigmoid activation.",
            "Implement backpropagation.",
            "Train for multiple epochs and show loss reduction."
          ],
          sampleInput: {
            input_features: 2,
            hidden_neurons: 4,
            output_neurons: 1,
            epochs: 500
          },
          sampleOutput: "Loss decreases and model predicts correctly"
        }
      ]
    }
  },
  web: {
    beginner: [
      {
        question: "Which library is commonly used for data manipulation in Python?",
        options: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
        answer: 1,
        explanation: "Pandas is widely used for data manipulation and analysis."
      },
      {
        question: "Which type of learning uses labeled data?",
        options: ["Unsupervised Learning", "Reinforcement Learning", "Supervised Learning", "Clustering"],
        answer: 2,
        explanation: "Supervised learning requires labeled input-output pairs."
      },
      {
        question: "Which algorithm is used for classification?",
        options: ["Linear Regression", "Logistic Regression", "K-Means", "PCA"],
        answer: 1,
        explanation: "Logistic Regression is used for classification problems."
      },
      {
        question: "What does CSV stand for?",
        options: ["Comma Separated Values", "Common System Values", "Column Sorted Values", "Computer Stored Values"],
        answer: 0,
        explanation: "CSV stands for Comma Separated Values."
      },
      {
        question: "Which function splits data into training and testing sets?",
        options: ["train_test_split()", "fit()", "predict()", "split_data()"],
        answer: 0,
        explanation: "train_test_split() is used to split datasets."
      },
      {
        question: "Which metric is used for classification accuracy?",
        options: ["MSE", "Accuracy", "RMSE", "MAE"],
        answer: 1,
        explanation: "Accuracy measures correct predictions over total predictions."
      },
      {
        question: "Which algorithm groups similar data points together?",
        options: ["Linear Regression", "K-Means", "Decision Tree", "Logistic Regression"],
        answer: 1,
        explanation: "K-Means is a clustering algorithm."
      },
      {
        question: "Which library is used for plotting graphs in Python?",
        options: ["TensorFlow", "Matplotlib", "Scikit-learn", "Keras"],
        answer: 1,
        explanation: "Matplotlib is used for data visualization."
      },
      {
        question: "What does ML stand for?",
        options: ["Machine Learning", "Model Learning", "Matrix Logic", "Machine Logic"],
        answer: 0,
        explanation: "ML stands for Machine Learning."
      },
      {
        question: "Which algorithm is used for regression?",
        options: ["KNN", "Linear Regression", "K-Means", "Naive Bayes"],
        answer: 1,
        explanation: "Linear Regression predicts continuous values."
      },
      {
        question: "Which file format is commonly used to store datasets?",
        options: ["CSV", "MP3", "JPEG", "HTML"],
        answer: 0,
        explanation: "CSV files are commonly used for datasets."
      },
      {
        question: "Which method is used to train a model?",
        options: ["fit()", "predict()", "score()", "train()"],
        answer: 0,
        explanation: "fit() is used to train a machine learning model."
      },
      {
        question: "Which technique reduces overfitting?",
        options: ["Regularization", "Duplication", "Overtraining", "Sorting"],
        answer: 0,
        explanation: "Regularization helps prevent overfitting."
      },
      {
        question: "Which of the following is a supervised learning algorithm?",
        options: ["K-Means", "Linear Regression", "PCA", "Apriori"],
        answer: 1,
        explanation: "Linear Regression is a supervised learning algorithm."
      },
      {
        question: "What does MSE stand for?",
        options: ["Mean Square Error", "Model Standard Error", "Maximum Square Error", "Mean Standard Estimate"],
        answer: 0,
        explanation: "MSE stands for Mean Square Error."
      },
      {
        question: "Which library provides machine learning algorithms in Python?",
        options: ["Scikit-learn", "NumPy", "Flask", "Django"],
        answer: 0,
        explanation: "Scikit-learn provides ML algorithms and tools."
      },
      {
        question: "Which term refers to input variables?",
        options: ["Labels", "Features", "Targets", "Outputs"],
        answer: 1,
        explanation: "Features are the input variables in ML."
      },
      {
        question: "Which algorithm is used for binary classification?",
        options: ["Logistic Regression", "K-Means", "PCA", "Apriori"],
        answer: 0,
        explanation: "Logistic Regression is commonly used for binary classification."
      },
      {
        question: "Which metric evaluates regression models?",
        options: ["Accuracy", "Precision", "Recall", "MAE"],
        answer: 3,
        explanation: "MAE (Mean Absolute Error) evaluates regression models."
      },
      {
        question: "What is the purpose of normalization?",
        options: ["Scale features", "Remove duplicates", "Split data", "Encode labels"],
        answer: 0,
        explanation: "Normalization scales features to a standard range."
      },
      {
        question: "Which algorithm is used for dimensionality reduction?",
        options: ["PCA", "KNN", "Linear Regression", "Naive Bayes"],
        answer: 0,
        explanation: "PCA reduces the number of features."
      },
      {
        question: "Which function is used to make predictions?",
        options: ["fit()", "predict()", "train()", "build()"],
        answer: 1,
        explanation: "predict() is used to generate predictions from a trained model."
      },
      {
        question: "Which learning type does not use labeled data?",
        options: ["Supervised", "Unsupervised", "Reinforcement", "Semi-supervised"],
        answer: 1,
        explanation: "Unsupervised learning works without labeled data."
      },
      {
        question: "Which algorithm is based on probability?",
        options: ["Naive Bayes", "K-Means", "Linear Regression", "Decision Tree"],
        answer: 0,
        explanation: "Naive Bayes is based on Bayes' Theorem."
      },
      {
        question: "Which technique is used to evaluate model performance?",
        options: ["Cross-validation", "Normalization", "Encoding", "Scaling"],
        answer: 0,
        explanation: "Cross-validation helps evaluate model performance."
      }
    ], intermediate: [
      {
        question: "Which technique is used to handle multicollinearity in regression?",
        options: ["Standardization", "PCA", "K-Means", "Cross Entropy"],
        answer: 1,
        explanation: "PCA reduces correlated features into principal components, helping handle multicollinearity."
      },
      {
        question: "Which metric is best suited for imbalanced classification problems?",
        options: ["Accuracy", "R-squared", "F1-Score", "MSE"],
        answer: 2,
        explanation: "F1-Score balances precision and recall, making it suitable for imbalanced datasets."
      },
      {
        question: "What does regularization primarily help to reduce?",
        options: ["Training speed", "Bias", "Overfitting", "Underfitting"],
        answer: 2,
        explanation: "Regularization adds penalties to reduce overfitting."
      },
      {
        question: "Which algorithm uses entropy and information gain?",
        options: ["KNN", "Decision Tree", "Linear Regression", "Naive Bayes"],
        answer: 1,
        explanation: "Decision Trees use entropy and information gain to split nodes."
      },
      {
        question: "What is the purpose of the learning rate in gradient descent?",
        options: ["Controls number of features", "Controls step size", "Controls model accuracy", "Controls dataset size"],
        answer: 1,
        explanation: "Learning rate determines the step size during optimization."
      },
      {
        question: "Which method is used for feature scaling?",
        options: ["Normalization", "Encoding", "Imputation", "Bagging"],
        answer: 0,
        explanation: "Normalization scales features into a specific range."
      },
      {
        question: "Which ensemble technique builds models sequentially?",
        options: ["Bagging", "Boosting", "Stacking", "Random Forest"],
        answer: 1,
        explanation: "Boosting builds models sequentially to correct previous errors."
      },
      {
        question: "Which algorithm is sensitive to feature scaling?",
        options: ["Decision Tree", "KNN", "Random Forest", "Naive Bayes"],
        answer: 1,
        explanation: "KNN relies on distance calculations, so scaling is important."
      },
      {
        question: "Which activation function is commonly used in hidden layers?",
        options: ["ReLU", "Softmax", "Linear", "Sigmoid (output only)"],
        answer: 0,
        explanation: "ReLU is widely used in hidden layers for deep learning models."
      },
      {
        question: "What does ROC curve represent?",
        options: ["Regression performance", "Clustering accuracy", "Classification threshold performance", "Loss reduction"],
        answer: 2,
        explanation: "ROC curve shows performance across different classification thresholds."
      },
      {
        question: "Which metric is used in regression evaluation?",
        options: ["Precision", "Recall", "RMSE", "F1-score"],
        answer: 2,
        explanation: "RMSE measures average prediction error in regression."
      },
      {
        question: "What does L1 regularization promote?",
        options: ["Large weights", "Sparse models", "High variance", "More features"],
        answer: 1,
        explanation: "L1 regularization can shrink some coefficients to zero, creating sparse models."
      },
      {
        question: "Which method is used for categorical encoding?",
        options: ["One-Hot Encoding", "StandardScaler", "MinMaxScaler", "Dropout"],
        answer: 0,
        explanation: "One-Hot Encoding converts categorical variables into binary vectors."
      },
      {
        question: "Which algorithm is commonly used for anomaly detection?",
        options: ["Isolation Forest", "Linear Regression", "KNN Regression", "PCA only"],
        answer: 0,
        explanation: "Isolation Forest is widely used for anomaly detection."
      },
      {
        question: "What does bias in ML refer to?",
        options: ["Error from wrong assumptions", "Data imbalance only", "Model complexity", "Feature scaling"],
        answer: 0,
        explanation: "Bias is error introduced by simplifying assumptions in the model."
      },
      {
        question: "Which technique improves model generalization?",
        options: ["Overfitting", "Cross-validation", "Data duplication", "High variance"],
        answer: 1,
        explanation: "Cross-validation helps evaluate and improve generalization."
      },
      {
        question: "Which loss function is used for binary classification?",
        options: ["Mean Squared Error", "Cross-Entropy Loss", "Hinge Loss (regression)", "MAE"],
        answer: 1,
        explanation: "Binary cross-entropy is commonly used for binary classification."
      },
      {
        question: "Which algorithm is based on Bayes' theorem?",
        options: ["Naive Bayes", "K-Means", "SVM", "Decision Tree"],
        answer: 0,
        explanation: "Naive Bayes classifier is based on Bayes' theorem."
      },
      {
        question: "What does variance measure in ML?",
        options: ["Model complexity", "Error due to sensitivity to training data", "Data size", "Feature importance"],
        answer: 1,
        explanation: "Variance measures how sensitive a model is to changes in training data."
      },
      {
        question: "Which technique randomly samples data with replacement?",
        options: ["Boosting", "Bagging", "Normalization", "Encoding"],
        answer: 1,
        explanation: "Bagging uses bootstrap sampling (with replacement)."
      },
      {
        question: "Which algorithm is margin-based classifier?",
        options: ["SVM", "KNN", "Naive Bayes", "K-Means"],
        answer: 0,
        explanation: "Support Vector Machine maximizes the margin between classes."
      },
      {
        question: "Which parameter controls tree depth in Decision Trees?",
        options: ["max_depth", "n_neighbors", "learning_rate", "alpha"],
        answer: 0,
        explanation: "max_depth limits how deep the tree can grow."
      },
      {
        question: "Which method prevents neural network overfitting?",
        options: ["Dropout", "Scaling", "Encoding", "Imputation"],
        answer: 0,
        explanation: "Dropout randomly disables neurons during training to prevent overfitting."
      },
      {
        question: "Which algorithm works well for high-dimensional sparse data?",
        options: ["Naive Bayes", "K-Means", "Linear Regression only", "KNN"],
        answer: 0,
        explanation: "Naive Bayes performs well with high-dimensional sparse data like text."
      },
      {
        question: "Which metric balances precision and recall?",
        options: ["Accuracy", "F1-Score", "MSE", "R-squared"],
        answer: 1,
        explanation: "F1-Score is the harmonic mean of precision and recall."
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Build a JWT-based Authentication System using Node.js and Express.",
          marks: 15,
          constraints: [
            "Implement user registration and login endpoints.",
            "Hash passwords using bcrypt.",
            "Generate JWT token on successful login.",
            "Protect private routes using middleware.",
            "Do not use third-party authentication services (e.g., Auth0)."
          ],
          sampleInput: {
            email: "user@example.com",
            password: "SecurePass123"
          },
          sampleOutput: "JWT token generated and protected route accessible with valid token"
        },
        {
          question: "Create a Real-Time Chat Application using WebSockets.",
          marks: 15,
          constraints: [
            "Use WebSocket or Socket.io for real-time communication.",
            "Support multiple users.",
            "Broadcast messages to all connected clients.",
            "Display timestamp for each message.",
            "Do not refresh the page to update messages."
          ],
          sampleInput: {
            message: "Hello everyone!"
          },
          sampleOutput: "Message instantly displayed to all connected users"
        },
        {
          question: "Implement Infinite Scrolling with API Pagination.",
          marks: 12,
          constraints: [
            "Fetch paginated data from a public API.",
            "Load new data when user scrolls near bottom.",
            "Show loading spinner while fetching.",
            "Prevent duplicate API calls.",
            "Do not use external infinite scroll libraries."
          ],
          sampleInput: {
            page: 1,
            limit: 10
          },
          sampleOutput: "New items appended automatically while scrolling"
        },
        {
          question: "Build a Role-Based Access Control (RBAC) System.",
          marks: 15,
          constraints: [
            "Define roles (Admin, User, Editor).",
            "Restrict UI elements based on role.",
            "Protect backend routes based on role.",
            "Store roles securely in database.",
            "Do not hardcode permissions in frontend only."
          ],
          sampleInput: {
            role: "Admin"
          },
          sampleOutput: "Admin dashboard accessible, restricted pages blocked for other roles"
        },
        {
          question: "Create a Custom Form Validation Library in JavaScript.",
          marks: 10,
          constraints: [
            "Validate required, email, password strength fields.",
            "Display real-time error messages.",
            "Support custom validation rules.",
            "Do not use external validation libraries.",
            "Ensure accessibility compliance."
          ],
          sampleInput: {
            email: "invalid-email",
            password: "123"
          },
          sampleOutput: "Validation errors displayed for invalid fields"
        },
        {
          question: "Develop a REST API with Filtering, Sorting, and Search.",
          marks: 12,
          constraints: [
            "Implement query parameters for filtering and sorting.",
            "Support keyword search.",
            "Use proper HTTP status codes.",
            "Handle invalid query parameters gracefully.",
            "Do not use GraphQL."
          ],
          sampleInput: {
            search: "laptop",
            sort: "price_desc"
          },
          sampleOutput: "Filtered and sorted product list returned in JSON"
        },
        {
          question: "Implement File Upload with Image Preview and Server Storage.",
          marks: 12,
          constraints: [
            "Allow only image formats.",
            "Preview image before upload.",
            "Store image on server securely.",
            "Limit file size to 2MB.",
            "Do not use third-party cloud storage."
          ],
          sampleInput: {
            filename: "profile.png"
          },
          sampleOutput: "Image preview shown and file saved successfully"
        },
        {
          question: "Create a Progressive Web App (PWA) with Offline Support.",
          marks: 15,
          constraints: [
            "Implement service worker.",
            "Cache static assets.",
            "Display offline fallback page.",
            "Add manifest.json file.",
            "Ensure installable on mobile devices."
          ],
          sampleInput: {
            offline: true
          },
          sampleOutput: "App loads cached content even without internet"
        },
        {
          question: "Build a Drag-and-Drop Kanban Board.",
          marks: 15,
          constraints: [
            "Implement drag-and-drop functionality.",
            "Allow task movement between columns.",
            "Persist tasks using localStorage or database.",
            "Support task creation and deletion.",
            "Do not use external drag-drop libraries."
          ],
          sampleInput: {
            task: "Complete project documentation"
          },
          sampleOutput: "Task draggable across columns and saved persistently"
        },
        {
          question: "Optimize a Web Application for Performance.",
          marks: 10,
          constraints: [
            "Implement lazy loading for images.",
            "Minimize and bundle JS/CSS.",
            "Use code splitting.",
            "Reduce initial load time under 2 seconds.",
            "Measure performance using browser dev tools."
          ],
          sampleInput: {
            pageSize: "large"
          },
          sampleOutput: "Improved load time and performance metrics displayed"
        }
      ]
    }
  },
  python: {
    beginner: [
      {
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "func", "define"],
        answer: 1,
        explanation: "The 'def' keyword is used to define a function in Python."
      },
      {
        question: "Which data type is used to store text in Python?",
        options: ["int", "str", "float", "bool"],
        answer: 1,
        explanation: "The 'str' data type is used to store text."
      },
      {
        question: "What is the output of print(2 + 3)?",
        options: ["23", "5", "6", "Error"],
        answer: 1,
        explanation: "2 + 3 equals 5."
      },
      {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/* */", "<!-- -->"],
        answer: 1,
        explanation: "The '#' symbol is used for single-line comments in Python."
      },
      {
        question: "Which function is used to get user input?",
        options: ["input()", "print()", "scan()", "get()"],
        answer: 0,
        explanation: "input() is used to take user input from the console."
      },
      {
        question: "Which of the following is a valid variable name?",
        options: ["1name", "name_1", "name-1", "name@1"],
        answer: 1,
        explanation: "Variable names can include letters, numbers, and underscores, but cannot start with a number."
      },
      {
        question: "What is the output of print(type(10))?",
        options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'list'>"],
        answer: 0,
        explanation: "10 is an integer, so its type is <class 'int'>."
      },
      {
        question: "Which operator is used for multiplication?",
        options: ["*", "+", "-", "/"],
        answer: 0,
        explanation: "The '*' operator is used for multiplication."
      },
      {
        question: "What is the output of print(10 / 2)?",
        options: ["5", "5.0", "10", "Error"],
        answer: 1,
        explanation: "Division in Python returns a float, so 10 / 2 is 5.0."
      },
      {
        question: "Which data structure uses square brackets []?",
        options: ["Tuple", "Set", "List", "Dictionary"],
        answer: 2,
        explanation: "Lists are defined using square brackets []."
      },
      {
        question: "How do you start a for loop in Python?",
        options: ["for i to 5:", "for(i=0;i<5;i++)", "for i in range(5):", "loop i in range(5):"],
        answer: 2,
        explanation: "Python uses 'for i in range():' syntax for loops."
      },
      {
        question: "What is the output of print(3 == 3)?",
        options: ["True", "False", "3", "Error"],
        answer: 0,
        explanation: "3 equals 3, so the result is True."
      },
      {
        question: "Which keyword is used for conditional statements?",
        options: ["if", "when", "condition", "check"],
        answer: 0,
        explanation: "The 'if' keyword is used to create conditional statements."
      },
      {
        question: "Which method converts a string to lowercase?",
        options: ["lower()", "toLower()", "lowercase()", "small()"],
        answer: 0,
        explanation: "The lower() method converts a string to lowercase."
      },
      {
        question: "Which of the following is a boolean value?",
        options: ["True", "true", "TRUE", "1"],
        answer: 0,
        explanation: "Python boolean values are True and False (case-sensitive)."
      },
      {
        question: "What is the output of print(len('Python'))?",
        options: ["5", "6", "7", "Error"],
        answer: 1,
        explanation: "'Python' has 6 characters."
      },
      {
        question: "Which keyword is used to exit a loop?",
        options: ["stop", "exit", "break", "end"],
        answer: 2,
        explanation: "The 'break' keyword exits a loop."
      },
      {
        question: "Which function converts a string to an integer?",
        options: ["str()", "int()", "float()", "convert()"],
        answer: 1,
        explanation: "int() converts a string to an integer."
      },
      {
        question: "Which data type is immutable?",
        options: ["List", "Dictionary", "Set", "Tuple"],
        answer: 3,
        explanation: "Tuples are immutable, meaning they cannot be changed after creation."
      },
      {
        question: "What is the output of print(2 ** 3)?",
        options: ["6", "8", "9", "5"],
        answer: 1,
        explanation: "2 ** 3 means 2 to the power of 3, which equals 8."
      },
      {
        question: "Which method adds an item to the end of a list?",
        options: ["add()", "append()", "insert()", "push()"],
        answer: 1,
        explanation: "append() adds an item to the end of a list."
      },
      {
        question: "Which symbol is used for equality comparison?",
        options: ["=", "==", "!=", "==="],
        answer: 1,
        explanation: "'==' is used to compare two values for equality."
      },
      {
        question: "What does the range(3) function generate?",
        options: ["1,2,3", "0,1,2", "0,1,2,3", "3,2,1"],
        answer: 1,
        explanation: "range(3) generates numbers from 0 up to (but not including) 3."
      },
      {
        question: "Which of the following creates a dictionary?",
        options: ["{}", "[]", "()", "<>"],
        answer: 0,
        explanation: "Curly braces {} are used to create dictionaries."
      },
      {
        question: "What is the output of print(bool(0))?",
        options: ["True", "False", "0", "Error"],
        answer: 1,
        explanation: "bool(0) returns False because 0 is considered False in Python."
      }
    ], intermediate: [

      {
        question: "What will be the output of: print([i for i in range(3)])?",
        options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "Error"],
        answer: 1,
        explanation: "range(3) generates 0,1,2 and list comprehension creates [0, 1, 2]."
      },
      {
        question: "Which keyword is used to create an anonymous function in Python?",
        options: ["def", "lambda", "func", "anonymous"],
        answer: 1,
        explanation: "The 'lambda' keyword is used to create anonymous functions."
      },
      {
        question: "What will be the output of: print(10 // 3)?",
        options: ["3.33", "3", "4", "Error"],
        answer: 1,
        explanation: "// performs floor division, so 10 // 3 equals 3."
      },
      {
        question: "Which method is used to remove and return the last element of a list?",
        options: ["remove()", "delete()", "pop()", "discard()"],
        answer: 2,
        explanation: "pop() removes and returns the last element of a list."
      },
      {
        question: "What does the map() function return in Python 3?",
        options: ["List", "Tuple", "Iterator", "Set"],
        answer: 2,
        explanation: "In Python 3, map() returns an iterator."
      },
      {
        question: "Which of the following creates a set?",
        options: ["{}", "[]", "set()", "()"],
        answer: 2,
        explanation: "set() creates an empty set. {} creates an empty dictionary."
      },
      {
        question: "What will be the output of: print(bool([]))?",
        options: ["True", "False", "None", "Error"],
        answer: 1,
        explanation: "An empty list is considered False in Python."
      },
      {
        question: "Which statement is used to handle multiple conditions?",
        options: ["if-else", "switch", "elif", "case"],
        answer: 2,
        explanation: "The 'elif' statement is used to check multiple conditions."
      },
      {
        question: "What will be the output of: print('Python'[::2])?",
        options: ["Pto", "Ptoh", "Pto n", "Error"],
        answer: 0,
        explanation: "Slicing with step 2 selects every second character: P, t, o."
      },
      {
        question: "Which built-in function is used to sort a list permanently?",
        options: ["sort()", "sorted()", "arrange()", "order()"],
        answer: 0,
        explanation: "sort() modifies the original list permanently."
      },
      {
        question: "What is the output of: print(type({}))?",
        options: ["<class 'set'>", "<class 'list'>", "<class 'dict'>", "<class 'tuple'>"],
        answer: 2,
        explanation: "{} creates an empty dictionary."
      },
      {
        question: "Which keyword is used to create a generator?",
        options: ["return", "yield", "generate", "lambda"],
        answer: 1,
        explanation: "The 'yield' keyword is used to create a generator."
      },
      {
        question: "What will be the output of: print(5 in [1,2,3,4])?",
        options: ["True", "False", "None", "Error"],
        answer: 1,
        explanation: "5 is not present in the list, so it returns False."
      },
      {
        question: "Which method adds multiple elements to a list?",
        options: ["append()", "extend()", "add()", "insert()"],
        answer: 1,
        explanation: "extend() adds multiple elements from an iterable."
      },
      {
        question: "What does the zip() function do?",
        options: ["Combines iterables element-wise", "Sorts lists", "Filters elements", "Maps values"],
        answer: 0,
        explanation: "zip() combines elements from multiple iterables into tuples."
      },
      {
        question: "What will be the output of: print(len({1,2,2,3}))?",
        options: ["4", "3", "2", "Error"],
        answer: 1,
        explanation: "Sets store unique elements, so duplicates are removed."
      },
      {
        question: "Which exception occurs when accessing a non-existent dictionary key?",
        options: ["ValueError", "IndexError", "KeyError", "TypeError"],
        answer: 2,
        explanation: "Accessing a missing dictionary key raises KeyError."
      },
      {
        question: "What will be the output of: print(list(range(2, 8, 2)))?",
        options: ["[2,4,6,8]", "[2,4,6]", "[1,3,5,7]", "[2,3,4,5,6,7]"],
        answer: 1,
        explanation: "range(2,8,2) generates 2,4,6."
      },
      {
        question: "Which function is used to filter elements from an iterable?",
        options: ["map()", "filter()", "reduce()", "zip()"],
        answer: 1,
        explanation: "filter() filters elements based on a condition."
      },
      {
        question: "What will be the output of: print('5' + '3')?",
        options: ["8", "53", "Error", "None"],
        answer: 1,
        explanation: "Both are strings, so they are concatenated."
      },
      {
        question: "Which keyword is used to define a class?",
        options: ["def", "class", "object", "struct"],
        answer: 1,
        explanation: "The 'class' keyword defines a class."
      },
      {
        question: "What is the output of: print(type(lambda x: x))?",
        options: ["<class 'function'>", "<class 'lambda'>", "<class 'method'>", "Error"],
        answer: 0,
        explanation: "Lambda functions are of type 'function'."
      },
      {
        question: "Which method checks if all elements in an iterable are True?",
        options: ["any()", "all()", "check()", "bool()"],
        answer: 1,
        explanation: "all() returns True if all elements are True."
      },
      {
        question: "What will be the output of: print(any([0, False, 5]))?",
        options: ["True", "False", "None", "Error"],
        answer: 0,
        explanation: "any() returns True if at least one element is True. 5 is True."
      },
      {
        question: "Which module is used for working with JSON data in Python?",
        options: ["json", "jsonlib", "datajson", "pyjson"],
        answer: 0,
        explanation: "The built-in 'json' module is used for JSON operations."
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Implement a Multithreaded Web Scraper in Python.",
          marks: 20,
          constraints: [
            "Use threading or concurrent.futures.",
            "Fetch multiple URLs concurrently.",
            "Handle network timeouts gracefully.",
            "Store scraped results in JSON format.",
            "Limit maximum concurrent threads."
          ],
          sampleInput: {
            urls: ["https://example.com", "https://example.org"]
          },
          sampleOutput: "Content from both URLs scraped and saved successfully"
        },
        {
          question: "Create a Python Decorator for Role-Based Access Control.",
          marks: 15,
          constraints: [
            "Accept user role as argument.",
            "Allow or deny function execution based on role.",
            "Raise custom PermissionDenied exception.",
            "Support multiple roles.",
            "Do not hardcode roles inside function body."
          ],
          sampleInput: {
            role: "Admin"
          },
          sampleOutput: "Access granted to protected function"
        },
        {
          question: "Develop an Asynchronous API Client using asyncio and aiohttp.",
          marks: 20,
          constraints: [
            "Use async/await syntax.",
            "Fetch data from multiple endpoints concurrently.",
            "Handle HTTP errors properly.",
            "Timeout if request exceeds limit.",
            "Return parsed JSON responses."
          ],
          sampleInput: {
            endpoints: ["/users", "/posts"]
          },
          sampleOutput: "Fetched and returned JSON data asynchronously"
        },
        {
          question: "Implement a Custom Python Generator for Streaming Large Files.",
          marks: 15,
          constraints: [
            "Read file in chunks using yield.",
            "Avoid loading entire file into memory.",
            "Handle file not found exceptions.",
            "Support configurable chunk size.",
            "Demonstrate memory efficiency."
          ],
          sampleInput: {
            file: "largefile.txt",
            chunkSize: 1024
          },
          sampleOutput: "File streamed successfully in chunks"
        },
        {
          question: "Build a Mini Search Engine using Inverted Index in Python.",
          marks: 25,
          constraints: [
            "Tokenize text documents.",
            "Create inverted index dictionary.",
            "Support multi-word search queries.",
            "Rank results using term frequency.",
            "Handle large dataset efficiently."
          ],
          sampleInput: {
            query: "machine learning"
          },
          sampleOutput: "Ranked list of relevant documents returned"
        },
      ]
    }
  },
  sql: {
    beginner: [
      {
        question: "What is the correct way to create a variable in Python?",
        options: ["int x = 10", "x = 10", "var x = 10", "x := 10"],
        answer: 1,
        explanation: "In Python, variables are created using simple assignment with =."
      },
      {
        question: "Which data type is used to store decimal numbers?",
        options: ["int", "str", "float", "bool"],
        answer: 2,
        explanation: "The float data type stores decimal (floating point) numbers."
      },
      {
        question: "What is the output of print(5 + 2)?",
        options: ["52", "7", "10", "Error"],
        answer: 1,
        explanation: "5 + 2 equals 7."
      },
      {
        question: "Which keyword is used to define a function?",
        options: ["func", "define", "def", "function"],
        answer: 2,
        explanation: "Functions in Python are defined using the def keyword."
      },
      {
        question: "Which symbol is used to write a comment in Python?",
        options: ["//", "#", "/* */", "--"],
        answer: 1,
        explanation: "Python uses # for single-line comments."
      },
      {
        question: "Which data type is used to store True or False values?",
        options: ["int", "bool", "str", "float"],
        answer: 1,
        explanation: "Boolean (bool) stores True or False values."
      },
      {
        question: "What is the output of print(type(10))?",
        options: ["int", "<class 'int'>", "integer", "number"],
        answer: 1,
        explanation: "type() returns the class type of the object."
      },
      {
        question: "Which function is used to take input from the user?",
        options: ["get()", "read()", "input()", "scan()"],
        answer: 2,
        explanation: "input() allows user input in Python."
      },
      {
        question: "Which brackets are used to create a list?",
        options: ["()", "{}", "[]", "<>"],
        answer: 2,
        explanation: "Lists are created using square brackets []."
      },
      {
        question: "Which method is used to add an element to a list?",
        options: ["add()", "append()", "push()", "insertLast()"],
        answer: 1,
        explanation: "append() adds an element to the end of a list."
      },
      {
        question: "What does len() function do?",
        options: ["Returns length", "Deletes element", "Adds element", "Sorts list"],
        answer: 0,
        explanation: "len() returns the number of elements in an object."
      },
      {
        question: "What is the output of print(10 // 3)?",
        options: ["3.33", "3", "4", "3.0"],
        answer: 1,
        explanation: "// performs floor division and returns 3."
      },
      {
        question: "Which operator is used for power (exponent)?",
        options: ["^", "**", "//", "%"],
        answer: 1,
        explanation: "** is used for exponentiation."
      },
      {
        question: "Which statement is used for decision making?",
        options: ["loop", "if", "check", "case"],
        answer: 1,
        explanation: "if is used for conditional statements."
      },
      {
        question: "What is the output of print('Hi' * 3)?",
        options: ["HiHiHi", "Hi 3", "Error", "3Hi"],
        answer: 0,
        explanation: "String multiplication repeats the string."
      },
      {
        question: "Which of the following is a tuple?",
        options: ["[1,2,3]", "{1,2,3}", "(1,2,3)", "<1,2,3>"],
        answer: 2,
        explanation: "Tuples are created using parentheses ()."
      },
      {
        question: "Which loop is used to iterate over a sequence?",
        options: ["while", "for", "loop", "repeat"],
        answer: 1,
        explanation: "for loop is used to iterate over sequences."
      },
      {
        question: "What does break statement do?",
        options: ["Skips iteration", "Stops loop", "Restarts loop", "Pauses program"],
        answer: 1,
        explanation: "break exits the loop immediately."
      },
      {
        question: "What does continue statement do?",
        options: ["Stops loop", "Skips current iteration", "Ends program", "Restarts program"],
        answer: 1,
        explanation: "continue skips the current iteration."
      },
      {
        question: "Which operator checks equality?",
        options: ["=", "==", "!=", "<>"],
        answer: 1,
        explanation: "== compares two values for equality."
      },
      {
        question: "What is the output of bool(0)?",
        options: ["True", "False", "0", "Error"],
        answer: 1,
        explanation: "0 is considered False in Boolean context."
      },
      {
        question: "Which data type stores key-value pairs?",
        options: ["list", "tuple", "dictionary", "set"],
        answer: 2,
        explanation: "Dictionary stores data as key:value pairs."
      },
      {
        question: "What does range(4) generate?",
        options: ["1,2,3,4", "0,1,2,3", "0,1,2,3,4", "1,2,3"],
        answer: 1,
        explanation: "range(4) generates numbers from 0 to 3."
      },
      {
        question: "Which function converts a string to integer?",
        options: ["str()", "int()", "float()", "bool()"],
        answer: 1,
        explanation: "int() converts a string to an integer."
      },
      {
        question: "What does the zip() function do?",
        options: ["Combines iterables element-wise", "Sorts lists", "Filters elements", "Maps values"],
        answer: 0,
        explanation: "zip() combines elements from multiple iterables into tuples."
      }
    ], intermediate: [
      {
        question: "What is the output of list(map(lambda x: x*2, [1,2,3]))?",
        options: ["[1,2,3]", "[2,4,6]", "[1,4,9]", "Error"],
        answer: 1,
        explanation: "map() applies the lambda function to each element, doubling the values."
      },
      {
        question: "What does the pass statement do?",
        options: ["Stops execution", "Skips iteration", "Does nothing", "Raises error"],
        answer: 2,
        explanation: "pass is a placeholder that does nothing."
      },
      {
        question: "Which of the following is mutable?",
        options: ["tuple", "str", "list", "int"],
        answer: 2,
        explanation: "Lists are mutable and can be modified."
      },
      {
        question: "What is the output of 'abc'.upper()?",
        options: ["abc", "ABC", "Abc", "Error"],
        answer: 1,
        explanation: "upper() converts all characters to uppercase."
      },
      {
        question: "Which keyword is used to handle exceptions?",
        options: ["try", "catch", "handle", "excepted"],
        answer: 0,
        explanation: "Exceptions are handled using try and except blocks."
      },
      {
        question: "What is the output of bool([])?",
        options: ["True", "False", "None", "Error"],
        answer: 1,
        explanation: "An empty list evaluates to False."
      },
      {
        question: "Which method removes and returns the last list item?",
        options: ["remove()", "delete()", "pop()", "clear()"],
        answer: 2,
        explanation: "pop() removes and returns the last element."
      },
      {
        question: "What is the output of {1,2,2,3}?",
        options: ["{1,2,2,3}", "{1,2,3}", "[1,2,3]", "Error"],
        answer: 1,
        explanation: "Sets do not allow duplicate values."
      },
      {
        question: "Which operator is used for membership testing?",
        options: ["in", "is", "==", "!="],
        answer: 0,
        explanation: "The 'in' operator checks membership."
      },
      {
        question: "What does the is operator compare?",
        options: ["Values", "Types", "Memory location", "Length"],
        answer: 2,
        explanation: "'is' checks if two variables refer to the same object."
      },
      {
        question: "What is the output of len({'a':1,'b':2})?",
        options: ["1", "2", "3", "Error"],
        answer: 1,
        explanation: "len() returns the number of keys in a dictionary."
      },
      {
        question: "Which function is used to open a file?",
        options: ["file()", "open()", "read()", "write()"],
        answer: 1,
        explanation: "open() is used to open files in Python."
      },
      {
        question: "What is the default return value of a function without return statement?",
        options: ["0", "False", "None", "Empty string"],
        answer: 2,
        explanation: "Functions return None by default."
      },
      {
        question: "What is the output of [x for x in range(3)]?",
        options: ["[1,2,3]", "[0,1,2]", "[0,1,2,3]", "Error"],
        answer: 1,
        explanation: "range(3) generates 0,1,2."
      },
      {
        question: "Which keyword is used to create a class?",
        options: ["class", "define", "object", "struct"],
        answer: 0,
        explanation: "Classes are created using the class keyword."
      },
      {
        question: "What is the output of 10 % 3?",
        options: ["3", "1", "0", "3.3"],
        answer: 1,
        explanation: "% returns the remainder of division."
      },
      {
        question: "Which of the following creates a dictionary?",
        options: ["dict()", "{}", "Both A and B", "[]"],
        answer: 2,
        explanation: "Dictionaries can be created using dict() or {}."
      },
      {
        question: "What does enumerate() return?",
        options: ["Index and value pairs", "Only values", "Only index", "Sorted values"],
        answer: 0,
        explanation: "enumerate() returns index and corresponding value."
      },
      {
        question: "Which statement is used to import a module?",
        options: ["include", "require", "import", "using"],
        answer: 2,
        explanation: "Modules are imported using the import keyword."
      },
      {
        question: "What is the output of type([])?",
        options: ["<class 'list'>", "list", "[]", "Error"],
        answer: 0,
        explanation: "type([]) returns <class 'list'>."
      },
      {
        question: "Which method converts a string into a list of words?",
        options: ["split()", "join()", "replace()", "strip()"],
        answer: 0,
        explanation: "split() divides a string into a list."
      },
      {
        question: "What is the output of min([3,1,4])?",
        options: ["3", "1", "4", "Error"],
        answer: 1,
        explanation: "min() returns the smallest value."
      },
      {
        question: "Which keyword is used to define anonymous functions?",
        options: ["def", "lambda", "anon", "func"],
        answer: 1,
        explanation: "lambda is used to create anonymous functions."
      },
      {
        question: "What is the output of 2 == 2.0?",
        options: ["True", "False", "Error", "None"],
        answer: 0,
        explanation: "Python considers 2 and 2.0 equal in value."
      },
      {
        question: "What does sorted([3,2,1]) return?",
        options: ["[3,2,1]", "[1,2,3]", "(1,2,3)", "Error"],
        answer: 1,
        explanation: "sorted() returns a new sorted list."
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Design and Optimize a Complex Multi-Table Reporting Query.",
          marks: 5,
          constraints: [
            "Join at least 5 related tables (e.g., users, orders, products, payments, reviews).",
            "Use aggregate functions (SUM, COUNT, AVG).",
            "Implement GROUP BY and HAVING clauses properly.",
            "Optimize using indexes.",
            "Query execution time must be under 2 seconds for large datasets."
          ],
          sampleInput: {
            startDate: "2025-01-01",
            endDate: "2025-01-31"
          },
          sampleOutput: "Monthly sales report with total revenue, total orders, average rating per product"
        },

        {
          question: "Implement Role-Based Access Control (RBAC) at Database Level.",
          marks: 5,
          constraints: [
            "Create roles such as Admin, Manager, and User.",
            "Grant and revoke permissions properly.",
            "Restrict table-level and column-level access.",
            "Prevent unauthorized SELECT, INSERT, UPDATE, DELETE operations.",
            "Use database-native role management (no application-level enforcement only)."
          ],
          sampleInput: {
            role: "Manager",
            action: "SELECT salary FROM employees"
          },
          sampleOutput: "Access denied due to insufficient privileges"
        },

        {
          question: "Build a Transaction-Safe Order Processing System.",
          marks: 5,
          constraints: [
            "Use BEGIN, COMMIT, and ROLLBACK properly.",
            "Maintain ACID properties.",
            "Prevent dirty reads and phantom reads.",
            "Implement row-level locking.",
            "Handle stock updates safely under concurrent users."
          ],
          sampleInput: {
            userId: 101,
            productId: 501,
            quantity: 2
          },
          sampleOutput: "Order successfully placed and stock updated atomically"
        },

        {
          question: "Create an Advanced Stored Procedure with Error Handling.",
          marks: 12,
          constraints: [
            "Accept multiple input parameters.",
            "Use conditional logic (IF, CASE).",
            "Implement exception handling.",
            "Return custom error messages.",
            "Log failed transactions into an audit table."
          ],
          sampleInput: {
            accountId: 2001,
            transferAmount: 5000
          },
          sampleOutput: "Transfer successful OR Insufficient balance error logged"
        },

        {
          question: "Design a Scalable Database Indexing and Query Optimization Strategy.",
          marks: 13,
          constraints: [
            "Analyze slow queries using EXPLAIN plan.",
            "Create composite indexes.",
            "Avoid full table scans.",
            "Optimize JOIN operations.",
            "Demonstrate performance improvement before and after indexing."
          ],
          sampleInput: {
            query: "SELECT * FROM orders WHERE customer_id = 101 AND order_date > '2025-01-01'"
          },
          sampleOutput: "Query execution time reduced from 3.5s to 0.4s after indexing"
        }
      ]
    }
  },
  oops: {
    beginner: [
      {
        question: "What does OOP stand for?",
        marks: 1,
        options: [
          "Object Oriented Programming",
          "Object Organized Program",
          "Oriented Object Programming",
          "Only Object Programming"
        ],
        answer: "1"
      },
      {
        question: "Which of the following is a basic principle of OOP?",
        marks: 1,
        options: [
          "Compilation",
          "Encapsulation",
          "Execution",
          "Linking"
        ],
        answer: "2"
      },
      {
        question: "What is a Class in OOP?",
        marks: 1,
        options: [
          "A datatype",
          "A blueprint for creating objects",
          "A loop",
          "An operator"
        ],
        answer: "2"
      },
      {
        question: "What is an Object?",
        marks: 1,
        options: [
          "An instance of a class",
          "A function",
          "A keyword",
          "A loop"
        ],
        answer: "1"
      },
      {
        question: "Which concept hides implementation details?",
        marks: 1,
        options: [
          "Inheritance",
          "Abstraction",
          "Looping",
          "Compilation"
        ],
        answer: "2"
      },
      {
        question: "Which concept binds data and methods together?",
        marks: 1,
        options: [
          "Encapsulation",
          "Iteration",
          "Linking",
          "Scanning"
        ],
        answer: "1"
      },
      {
        question: "Which OOP feature promotes code reusability?",
        marks: 1,
        options: [
          "Constructor",
          "Inheritance",
          "Destructor",
          "Loop"
        ],
        answer: "2"
      },
      {
        question: "Inheritance represents which relationship?",
        marks: 1,
        options: [
          "Has-A",
          "Is-A",
          "Part-Of",
          "Belongs-To"
        ],
        answer: "2"
      },
      {
        question: "Polymorphism allows:",
        marks: 1,
        options: [
          "Same method name with different behavior",
          "Only one function in a class",
          "Multiple constructors only",
          "Private variables only"
        ],
        answer: "1"
      },
      {
        question: "Which keyword is used to define a class in C++?",
        marks: 1,
        options: [
          "define",
          "struct",
          "class",
          "object"
        ],
        answer: "3"
      },
      {
        question: "What is a Constructor?",
        marks: 1,
        options: [
          "Initializes an object",
          "Deletes an object",
          "Loops through data",
          "Prints output"
        ],
        answer: "1"
      },
      {
        question: "Which access specifier restricts access within the class?",
        marks: 1,
        options: [
          "public",
          "protected",
          "private",
          "global"
        ],
        answer: "3"
      },
      {
        question: "Which access specifier allows access from anywhere?",
        marks: 1,
        options: [
          "private",
          "protected",
          "public",
          "internal"
        ],
        answer: "3"
      },
      {
        question: "Function overloading is an example of:",
        marks: 1,
        options: [
          "Runtime polymorphism",
          "Compile-time polymorphism",
          "Encapsulation",
          "Abstraction"
        ],
        answer: "2"
      },
      {
        question: "Which of the following is not an OOP principle?",
        marks: 1,
        options: [
          "Encapsulation",
          "Inheritance",
          "Compilation",
          "Polymorphism"
        ],
        answer: "3"
      },
      {
        question: "What is Data Hiding?",
        marks: 1,
        options: [
          "Making variables public",
          "Making variables private",
          "Deleting variables",
          "Printing variables"
        ],
        answer: "2"
      },
      {
        question: "A Destructor is used to:",
        marks: 1,
        options: [
          "Initialize object",
          "Destroy object",
          "Copy object",
          "Create class"
        ],
        answer: "2"
      },
      {
        question: "Which symbol is used for inheritance in C++?",
        marks: 1,
        options: [
          ":",
          ";",
          "#",
          "&"
        ],
        answer: "1"
      },
      {
        question: "What is an Abstract Class?",
        marks: 1,
        options: [
          "A class that cannot be instantiated",
          "A class without methods",
          "A class with only variables",
          "A class without constructor"
        ],
        answer: "1"
      },
      {
        question: "Which concept protects data from unauthorized access?",
        marks: 1,
        options: [
          "Inheritance",
          "Encapsulation",
          "Looping",
          "Casting"
        ],
        answer: "2"
      },
      {
        question: "Which type of polymorphism is method overriding?",
        marks: 1,
        options: [
          "Compile-time",
          "Runtime",
          "Static only",
          "None"
        ],
        answer: "2"
      },
      {
        question: "Which feature allows multiple classes to share a common method name?",
        marks: 1,
        options: [
          "Encapsulation",
          "Polymorphism",
          "Compilation",
          "Linking"
        ],
        answer: "2"
      },
      {
        question: "Which of the following is an example of Encapsulation?",
        marks: 1,
        options: [
          "Using private variables with public getters",
          "Using global variables",
          "Using only loops",
          "Using macros"
        ],
        answer: "1"
      },
      {
        question: "Which concept reduces code duplication?",
        marks: 1,
        options: [
          "Inheritance",
          "Iteration",
          "Printing",
          "Execution"
        ],
        answer: "1"
      },
      {
        question: "The main goal of OOP is to:",
        marks: 1,
        options: [
          "Increase program size",
          "Improve code organization and reusability",
          "Remove functions",
          "Avoid classes"
        ],
        answer: "2"
      }
    ], intermediate: [
      {
        question: "Which OOP principle is primarily responsible for achieving data security?",
        marks: 2,
        options: [
          "Inheritance",
          "Encapsulation",
          "Polymorphism",
          "Overloading"
        ],
        answer: "2"
      },
      {
        question: "Which type of inheritance forms a chain of classes?",
        marks: 2,
        options: [
          "Multiple Inheritance",
          "Hierarchical Inheritance",
          "Multilevel Inheritance",
          "Hybrid Inheritance"
        ],
        answer: "3"
      },
      {
        question: "What is method overriding?",
        marks: 2,
        options: [
          "Defining multiple methods with same name in same class",
          "Redefining a base class method in derived class",
          "Creating static methods",
          "Hiding variables"
        ],
        answer: "2"
      },
      {
        question: "Which keyword is used to prevent inheritance in C++?",
        marks: 2,
        options: [
          "static",
          "virtual",
          "final",
          "const"
        ],
        answer: "3"
      },
      {
        question: "Which concept allows objects to be treated as instances of their parent class?",
        marks: 2,
        options: [
          "Abstraction",
          "Encapsulation",
          "Upcasting",
          "Compilation"
        ],
        answer: "3"
      },
      {
        question: "Dynamic polymorphism is achieved using:",
        marks: 2,
        options: [
          "Function overloading",
          "Templates",
          "Virtual functions",
          "Constructors"
        ],
        answer: "3"
      },
      {
        question: "Which of the following supports runtime polymorphism in C++?",
        marks: 2,
        options: [
          "Inline functions",
          "Virtual functions",
          "Macros",
          "Namespaces"
        ],
        answer: "2"
      },
      {
        question: "What is the diamond problem related to?",
        marks: 2,
        options: [
          "Encapsulation",
          "Multiple inheritance",
          "Abstraction",
          "Constructor overloading"
        ],
        answer: "2"
      },
      {
        question: "Which keyword is used to resolve diamond problem in C++?",
        marks: 2,
        options: [
          "static",
          "override",
          "virtual",
          "friend"
        ],
        answer: "3"
      },
      {
        question: "Which of the following is NOT a benefit of OOP?",
        marks: 2,
        options: [
          "Code Reusability",
          "Scalability",
          "Global Data Exposure",
          "Maintainability"
        ],
        answer: "3"
      },
      {
        question: "Which concept ensures only necessary details are exposed to the user?",
        marks: 2,
        options: [
          "Abstraction",
          "Inheritance",
          "Compilation",
          "Linking"
        ],
        answer: "1"
      },
      {
        question: "When does constructor of base class execute?",
        marks: 2,
        options: [
          "After derived class constructor",
          "Before derived class constructor",
          "Never executes",
          "Only if called manually"
        ],
        answer: "2"
      },
      {
        question: "Which access specifier allows access in derived class but not outside?",
        marks: 2,
        options: [
          "public", "private", "protected", "global"
        ],
        answer: "3"
      },
      {
        question: "Function overriding requires:",
        marks: 2,
        options: [
          "Same function signature",
          "Different function name",
          "Static keyword",
          "Private access"
        ],
        answer: "1"
      },
      {
        question: "Which relationship represents composition?",
        marks: 2,
        options: [
          "Is-A", "Has-A", "Belongs-To", "Extends"
        ],
        answer: "2"
      },
      {
        question: "What happens if a base class destructor is not virtual?",
        marks: 2,
        options: [
          "Derived destructor will not execute properly",
          "Program compiles faster",
          "Inheritance fails",
          "Nothing happens"
        ],
        answer: "1"
      },
      {
        question: "Which concept reduces tight coupling between classes?",
        marks: 2,
        options: [
          "Inheritance", "Abstraction", "Encapsulation", "Hardcoding"
        ],
        answer: "2"
      },
      {
        question: "Which keyword allows a function to be overridden?",
        marks: 2,
        options: [
          "const", "virtual", "static", "friend"
        ],
        answer: "2"
      },
      {
        question: "Which principle is violated by using too many global variables?",
        marks: 2,
        options: [
          "Encapsulation", "Inheritance", "Polymorphism", "Overloading"
        ],
        answer: "1"
      },
      {
        question: "Which concept allows same function name with different parameters?",
        marks: 2,
        options: [
          "Overriding", "Overloading", "Inheritance", "Abstraction"
        ],
        answer: "2"
      },
      {
        question: "Which of the following supports abstraction in C++?",
        marks: 2,
        options: [
          "Abstract classes", "Loops", "Switch statements", "Global variables"
        ],
        answer: "1"
      },
      {
        question: "In hierarchical inheritance:",
        marks: 2,
        options: [
          "One class inherits multiple classes",
          "Multiple classes inherit one class",
          "Classes form a chain",
          "No inheritance used"
        ],
        answer: "2"
      },
      {
        question: "Which concept helps achieve flexibility in code?",
        marks: 2,
        options: [
          "Polymorphism", "Hardcoding", "Static variables", "Global functions"
        ],
        answer: "1"
      },
      {
        question: "Friend function can access:",
        marks: 2,
        options: [
          "Only public members",
          "Only protected members",
          "Private and protected members",
          "Only static members"
        ],
        answer: "3"
      },
      {
        question: "Which concept improves maintainability of large applications?",
        marks: 2,
        options: [
          "OOP principles", "Global variables", "Goto statements", "Macros only"
        ],
        answer: "1"
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Design and Implement a Complete Inventory Management System using OOP principles.",
          marks: 15,
          constraints: [
            "Use Encapsulation to protect item data.",
            "Apply Inheritance for different item types (Electronics, Grocery, Clothing).",
            "Use Polymorphism for price calculation (discount, tax).",
            "Implement file/database persistence.",
            "Follow Single Responsibility Principle."
          ],
          sampleInput: {
            itemType: "Electronics",
            price: 50000,
            discount: 10
          },
          sampleOutput: "Final price calculated after discount and tax, item stored successfully."
        },
        {
          question: "Build a Scalable Online Payment System using OOP Design Patterns.",
          marks: 5,
          constraints: [
            "Implement Strategy Pattern for multiple payment methods (UPI, Card, NetBanking).",
            "Use Interface or Abstract Class for Payment method.",
            "Apply Open-Closed Principle.",
            "Add proper exception handling.",
            "Ensure extensibility for future payment methods."
          ],
          sampleInput: {
            paymentMethod: "UPI",
            amount: 2500
          },
          sampleOutput: "Payment processed successfully via UPI."
        },
        {
          question: "Create a Multiplayer Game Character System with Dynamic Abilities.",
          marks: 20,
          constraints: [
            "Use Base class Character with derived classes (Warrior, Mage, Archer).",
            "Implement Runtime Polymorphism for attack() method.",
            "Apply Composition for Weapon and Armor.",
            "Include virtual destructor.",
            "Demonstrate dynamic binding using base class pointer/reference."
          ],
          sampleInput: {
            characterType: "Mage",
            weapon: "FireStaff"
          },
          sampleOutput: "Mage attacks using FireStaff with magical damage."
        },
        {
          question: "Develop a Thread-Safe Bank Transaction System.",
          marks: 20,
          constraints: [
            "Encapsulate account balance properly.",
            "Use synchronization mechanisms (mutex/lock).",
            "Prevent race conditions.",
            "Implement deposit(), withdraw(), transfer() methods.",
            "Log failed transactions."
          ],
          sampleInput: {
            fromAccount: 101,
            toAccount: 202,
            amount: 5000
          },
          sampleOutput: "Transfer completed successfully with updated balances."
        },
        {
          question: "Design and Implement a Plugin-Based Application Architecture.",
          marks: 22,
          constraints: [
            "Use Interface or Abstract Base Class for Plugin contract.",
            "Load plugins dynamically.",
            "Apply Dependency Injection.",
            "Follow Open-Closed Principle.",
            "Ensure loose coupling between core system and plugins."
          ],
          sampleInput: {
            pluginName: "AnalyticsPlugin"
          },
          sampleOutput: "AnalyticsPlugin loaded and executed successfully."
        }
      ]
    }
  },
  os: {
    beginner: [
      {
        question: "What is an Operating System?",
        marks: 1,
        options: [
          "Application software", "Interface between hardware and user", "Database system", "Compiler"
        ],
        answer: "2"
      },
      {
        question: "Which of the following is a function of an OS?",
        marks: 1,
        options: [
          "Process management", "Memory management", "File system management", "All of the mentioned"
        ],
        answer: "4"
      },
      {
        question: "Which component interacts directly with hardware?",
        marks: 1,
        options: [
          "Shell", "Kernel", "Compiler", "Application"
        ],
        answer: "2"
      },
      {
        question: "Which scheduling algorithm works on First Come First Serve basis?",
        marks: 1,
        options: [
          "SJF", "Priority", "FCFS", "Round Robin"
        ],
        answer: "3"
      },
      {
        question: "Which memory is volatile?",
        marks: 1,
        options: [
          "ROM", "RAM", "Hard Disk", "SSD"
        ],
        answer: "2"
      },
      {
        question: "Which of the following is not an operating system?",
        marks: 1,
        options: [
          "Windows", "Linux", "Oracle", "macOS"
        ],
        answer: "3"
      },
      {
        question: "A process in execution is in which state?",
        marks: 1,
        options: [
          "Ready", "Running", "Waiting", "Terminated"
        ],
        answer: "2"
      },
      {
        question: "Which of the following is a real-time OS?",
        marks: 1,
        options: [
          "Windows 10", "Linux Mint", "VxWorks", "Ubuntu"
        ],
        answer: "3"
      },
      {
        question: "Deadlock occurs when?",
        marks: 1,
        options: [
          "Two processes share memory", "Processes wait indefinitely for resources", "CPU is idle", "Memory is full"
        ],
        answer: "2"
      },
      {
        question: "Which is responsible for booting the system?",
        marks: 1,
        options: [
          "Compiler", "Loader", "Bootstrap program", "Interpreter"
        ],
        answer: "3"
      },
      {
        question: "Which scheduling is preemptive?",
        marks: 1,
        options: [
          "FCFS", "SJF (non-preemptive)", "Round Robin", "None"
        ],
        answer: "3"
      },
      {
        question: "Which file system structure has all files in one directory?",
        marks: 1,
        options: [
          "Tree", "Single-level", "Two-level", "Graph"
        ],
        answer: "2"
      },
      {
        question: "Swapping is used for?",
        marks: 1,
        options: [
          "Process synchronization", "Memory management", "File storage", "Disk formatting"
        ],
        answer: "2"
      },
      {
        question: "Which register checks memory protection?",
        marks: 1,
        options: [
          "Program counter", "Relocation register", "Limit register", "Both relocation and limit register"
        ],
        answer: "4"
      },
      {
        question: "What is thrashing?",
        marks: 1,
        options: [
          "High CPU usage", "Excessive paging", "Disk failure", "Deadlock"
        ],
        answer: "2"
      },
      {
        question: "Which OS component provides user interface?",
        marks: 1,
        options: [
          "Kernel", "Shell", "CPU", "RAM"
        ],
        answer: "2"
      },
      {
        question: "Which is not a process state?",
        marks: 1,
        options: [
          "Ready", "Running", "Blocked", "Compiled"
        ],
        answer: "4"
      },
      {
        question: "Which technique avoids deadlock?",
        marks: 1,
        options: [
          "Banker’s Algorithm", "FIFO", "LRU", "FCFS"
        ],
        answer: "1"
      },
      {
        question: "Which memory is non-volatile?",
        marks: 1,
        options: [
          "RAM", "Cache", "ROM", "Registers"
        ],
        answer: "3"
      },
      {
        question: "CPU scheduling is basis of?",
        marks: 1,
        options: [
          "Multiprogramming", "Networking", "Compiling", "Linking"
        ],
        answer: "1"
      },
      {
        question: "Which is a secondary storage device?",
        marks: 1,
        options: [
          "RAM", "Cache", "Hard Disk", "Register"
        ],
        answer: "3"
      },
      {
        question: "Which of the following handles interrupts?",
        marks: 1,
        options: [
          "Compiler", "OS", "Application", "User"
        ],
        answer: "2"
      },
      {
        question: "Context switch occurs when?",
        marks: 1,
        options: [
          "CPU changes process", "Memory is allocated", "Disk is formatted", "File is opened"
        ],
        answer: "1"
      },
      {
        question: "Which is example of multitasking OS?",
        marks: 1,
        options: [
          "DOS", "Windows", "None", "BIOS"
        ],
        answer: "2"
      },
      {
        question: "Which of the following manages files?",
        marks: 1,
        options: [
          "File system", "CPU", "Cache", "Compiler"
        ],
        answer: "1"
      }
    ], intermediate: [
      {
        question: "Which algorithm gives minimum average waiting time?",
        marks: 1,
        options: ["FCFS", "SJF", "Round Robin", "Priority"],
        answer: "2"
      },
      {
        question: "In Round Robin scheduling, time quantum should be?",
        marks: 1,
        options: ["Very large", "Very small", "Balanced", "Zero"],
        answer: "3"
      },
      {
        question: "Which condition is not necessary for deadlock?",
        marks: 1,
        options: ["Mutual exclusion", "Hold and wait", "Preemption", "Circular wait"],
        answer: "3"
      },
      {
        question: "Which technique handles external fragmentation?",
        marks: 1,
        options: ["Paging", "Compaction", "Segmentation", "Spooling"],
        answer: "2"
      },
      {
        question: "Virtual memory is implemented using?",
        marks: 1,
        options: ["Paging", "Segmentation", "Both", "None"],
        answer: "3"
      },
      {
        question: "Page fault occurs when?",
        marks: 1,
        options: ["Page found in memory", "Page not found in memory", "CPU crash", "Disk failure"],
        answer: "2"
      },
      {
        question: "Which scheduling is non-preemptive?",
        marks: 1,
        options: ["FCFS", "Round Robin", "Preemptive Priority", "None"],
        answer: "1"
      },
      {
        question: "Semaphore is used for?",
        marks: 1,
        options: ["Memory allocation", "Process synchronization", "Disk formatting", "Scheduling"],
        answer: "2"
      },
      {
        question: "Critical section problem deals with?",
        marks: 1,
        options: ["Memory leak", "Race condition", "Page fault", "Deadlock"],
        answer: "2"
      },
      {
        question: "Which page replacement gives optimal result?",
        marks: 1,
        options: ["FIFO", "LRU", "Optimal", "Random"],
        answer: "3"
      },
      {
        question: "Thrashing occurs due to?",
        marks: 1,
        options: ["Low CPU usage", "High paging activity", "Large cache", "Small disk"],
        answer: "2"
      },
      {
        question: "Which memory allocation suffers external fragmentation?",
        marks: 1,
        options: ["Paging", "Segmentation", "Both", "None"],
        answer: "2"
      },
      {
        question: "Which technique reduces context switch overhead?",
        marks: 1,
        options: ["Large time quantum", "Small time quantum", "Zero time quantum", "None"],
        answer: "1"
      },
      {
        question: "Banker’s algorithm is used for?",
        marks: 1,
        options: ["Deadlock detection", "Deadlock avoidance", "Scheduling", "Memory allocation"],
        answer: "2"
      },
      {
        question: "Spooling is used for?",
        marks: 1,
        options: ["CPU scheduling", "Printer management", "Memory swapping", "Page replacement"],
        answer: "2"
      },
      {
        question: "Which file allocation method uses linked list?",
        marks: 1,
        options: ["Contiguous", "Linked", "Indexed", "None"],
        answer: "2"
      },
      {
        question: "Interrupt latency should be?",
        marks: 1,
        options: ["Maximum", "Minimal", "Zero", "Random"],
        answer: "2"
      },
      {
        question: "Which OS type guarantees deadline?",
        marks: 1,
        options: ["Batch", "Time-sharing", "Hard real-time", "Distributed"],
        answer: "3"
      },
      {
        question: "Which is example of distributed OS?",
        marks: 1,
        options: ["Windows Server", "Amoeba", "DOS", "BIOS"],
        answer: "2"
      },
      {
        question: "Which structure is used to store process information?",
        marks: 1,
        options: ["PCB", "FCB", "TCB", "DDB"],
        answer: "1"
      },
      {
        question: "Context switching time is?",
        marks: 1,
        options: ["Useful time", "Overhead", "CPU burst", "Idle time"],
        answer: "2"
      },
      {
        question: "Which scheduling may cause starvation?",
        marks: 1,
        options: ["Priority", "Round Robin", "FCFS", "FIFO"],
        answer: "1"
      },
      {
        question: "Which memory technique divides memory into fixed-size blocks?",
        marks: 1,
        options: ["Segmentation", "Paging", "Swapping", "Compaction"],
        answer: "2"
      },
      {
        question: "Demand paging loads page?",
        marks: 1,
        options: ["At program start", "When required", "At shutdown", "Never"],
        answer: "2"
      },
      {
        question: "Which device driver provides uniform interface?",
        marks: 1,
        options: ["I/O subsystem", "Kernel", "Shell", "API"],
        answer: "1"
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Implement a Preemptive CPU Scheduling Simulator.",
          marks: 15,
          constraints: [
            "Support at least two preemptive algorithms (Round Robin and Preemptive Priority).",
            "Allow dynamic process arrival times.",
            "Calculate waiting time, turnaround time, and response time.",
            "Handle context switching overhead.",
            "Do not use built-in scheduling libraries."
          ],
          sampleInput: {
            processes: [
              { id: "P1", arrival: 0, burst: 5, priority: 2 },
              { id: "P2", arrival: 1, burst: 3, priority: 1 },
              { id: "P3", arrival: 2, burst: 8, priority: 3 }
            ],
            algorithm: "RoundRobin",
            timeQuantum: 2
          },
          sampleOutput: "Gantt chart generated with average waiting time, turnaround time, and response time."
        },
        {
          question: "Design and Implement the Banker’s Algorithm for Deadlock Avoidance.",
          marks: 15,
          constraints: [
            "Accept dynamic input for processes and resource types.",
            "Maintain Allocation, Maximum, Need, and Available matrices.",
            "Determine safe sequence if it exists.",
            "Detect unsafe states correctly.",
            "Do not use external libraries for matrix operations."
          ],
          sampleInput: {
            processes: 5,
            resources: 3,
            allocation: [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]],
            maximum: [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]],
            available: [3, 3, 2]
          },
          sampleOutput: "System is in safe state. Safe sequence: P1 -> P3 -> P4 -> P0 -> P2"
        },
        {
          question: "Build a Virtual Memory Manager with Page Replacement Algorithms.",
          marks: 15,
          constraints: [
            "Implement FIFO, LRU, and Optimal page replacement algorithms.",
            "Simulate page reference string processing.",
            "Track page faults and hit ratio.",
            "Allow configurable frame size.",
            "Do not use built-in cache libraries."
          ],
          sampleInput: {
            referenceString: [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2],
            frames: 3,
            algorithm: "LRU"
          },
          sampleOutput: "Total Page Faults: 9, Hit Ratio: 0.30"
        },
        {
          question: "Implement a Multithreaded Producer-Consumer Problem Using Semaphores.",
          marks: 15,
          constraints: [
            "Use semaphores for synchronization.",
            "Implement bounded buffer.",
            "Prevent race conditions.",
            "Handle multiple producers and consumers.",
            "Do not use high-level concurrency frameworks."
          ],
          sampleInput: {
            bufferSize: 5,
            producers: 2,
            consumers: 2,
            itemsPerProducer: 5
          },
          sampleOutput: "All items produced and consumed successfully without race condition."
        },
        {
          question: "Design a File System Simulation with Indexed Allocation.",
          marks: 15,
          constraints: [
            "Simulate disk blocks and index blocks.",
            "Support file creation, deletion, and reading.",
            "Handle free space management.",
            "Prevent invalid block access.",
            "Do not use actual OS file APIs for storage simulation."
          ],
          sampleInput: {
            diskSize: 50,
            blockSize: 4,
            operations: ["create file1 10", "create file2 8", "delete file1"]
          },
          sampleOutput: "Files allocated using indexed blocks. Free space updated successfully."
        }
      ]
    }
  },
  networking: {
    beginner: [
      {
        question: "What does LAN stand for?",
        marks: 1,
        options: ["Local Area Network", "Large Area Network", "Long Area Node", "Light Access Network"],
        answer: "1"
      },
      {
        question: "Which device connects different networks together?",
        marks: 1,
        options: ["Switch", "Hub", "Router", "Repeater"],
        answer: "3"
      },
      {
        question: "Which protocol is used to browse websites?",
        marks: 1,
        options: ["FTP", "HTTP", "SMTP", "SNMP"],
        answer: "2"
      },
      {
        question: "What does IP stand for?",
        marks: 1,
        options: ["Internet Process", "Internet Protocol", "Internal Protocol", "Interface Program"],
        answer: "2"
      },
      {
        question: "Which topology uses a central hub?",
        marks: 1,
        options: ["Bus", "Ring", "Star", "Mesh"],
        answer: "3"
      },
      {
        question: "Which device amplifies signals in a network?",
        marks: 1,
        options: ["Router", "Repeater", "Bridge", "Gateway"],
        answer: "2"
      },
      {
        question: "What is the full form of WAN?",
        marks: 1,
        options: ["Wide Area Network", "Wireless Area Network", "World Access Network", "Web Area Network"],
        answer: "1"
      },
      {
        question: "Which protocol is used to send emails?",
        marks: 1,
        options: ["HTTP", "SMTP", "FTP", "ARP"],
        answer: "2"
      },
      {
        question: "Which layer of OSI handles routing?",
        marks: 1,
        options: ["Transport", "Network", "Data Link", "Session"],
        answer: "2"
      },
      {
        question: "Which cable is commonly used in LAN?",
        marks: 1,
        options: ["Coaxial", "Twisted Pair", "Fiber Optic", "All of the mentioned"],
        answer: "4"
      },
      {
        question: "What is a MAC address?",
        marks: 1,
        options: ["Logical address", "Physical address", "IP address", "Port number"],
        answer: "2"
      },
      {
        question: "Which protocol translates domain names to IP addresses?",
        marks: 1,
        options: ["HTTP", "DNS", "FTP", "SMTP"],
        answer: "2"
      },
      {
        question: "Which device works at the Data Link layer?",
        marks: 1,
        options: ["Router", "Switch", "Gateway", "Modem"],
        answer: "2"
      },
      {
        question: "Which topology has a single backbone cable?",
        marks: 1,
        options: ["Bus", "Star", "Mesh", "Ring"],
        answer: "1"
      },
      {
        question: "Which network covers a small geographical area?",
        marks: 1,
        options: ["WAN", "MAN", "LAN", "PAN"],
        answer: "3"
      },
      {
        question: "What is the default port of HTTP?",
        marks: 1,
        options: ["21", "25", "80", "443"],
        answer: "3"
      },
      {
        question: "Which protocol is used to transfer files?",
        marks: 1,
        options: ["FTP", "HTTP", "SMTP", "SNMP"],
        answer: "1"
      },
      {
        question: "Which layer ensures reliable data transfer?",
        marks: 1,
        options: ["Transport", "Network", "Physical", "Application"],
        answer: "1"
      },
      {
        question: "Which address is used to identify a device on a network?",
        marks: 1,
        options: ["IP address", "Port number", "Process ID", "File ID"],
        answer: "1"
      },
      {
        question: "Which device connects multiple devices in a LAN?",
        marks: 1,
        options: ["Switch", "Router", "Firewall", "Gateway"],
        answer: "1"
      },
      {
        question: "Which protocol is connection-oriented?",
        marks: 1,
        options: ["UDP", "TCP", "ICMP", "ARP"],
        answer: "2"
      },
      {
        question: "What does TCP stand for?",
        marks: 1,
        options: ["Transmission Control Protocol", "Transfer Communication Protocol", "Transport Control Process", "Transmission Connection Process"],
        answer: "1"
      },
      {
        question: "Which network is used for personal devices like Bluetooth?",
        marks: 1,
        options: ["LAN", "WAN", "PAN", "MAN"],
        answer: "3"
      },
      {
        question: "Which protocol is used for secure web browsing?",
        marks: 1,
        options: ["HTTP", "HTTPS", "FTP", "SMTP"],
        answer: "2"
      },
      {
        question: "Which OSI layer is closest to the user?",
        marks: 1,
        options: ["Application", "Physical", "Data Link", "Network"],
        answer: "1"
      },
    ], intermediate: [
      {
        question: "How many layers are there in the OSI model?",
        marks: 1,
        options: ["5", "6", "7", "8"],
        answer: "3"
      },
      {
        question: "Which protocol is used for dynamic IP address allocation?",
        marks: 1,
        options: ["DNS", "DHCP", "ARP", "ICMP"],
        answer: "2"
      },
      {
        question: "Which device separates collision domains?",
        marks: 1,
        options: ["Hub", "Switch", "Repeater", "Modem"],
        answer: "2"
      },
      {
        question: "Which layer performs error detection using CRC?",
        marks: 1,
        options: ["Network", "Transport", "Data Link", "Session"],
        answer: "3"
      },
      {
        question: "What is the default port number of HTTPS?",
        marks: 1,
        options: ["21", "80", "443", "25"],
        answer: "3"
      },
      {
        question: "Which routing protocol is distance-vector based?",
        marks: 1,
        options: ["OSPF", "RIP", "BGP", "IS-IS"],
        answer: "2"
      },
      {
        question: "Which protocol is used to find MAC address from IP?",
        marks: 1,
        options: ["RARP", "ARP", "ICMP", "SNMP"],
        answer: "2"
      },
      {
        question: "Which layer handles flow control?",
        marks: 1,
        options: ["Transport", "Application", "Physical", "Presentation"],
        answer: "1"
      },
      {
        question: "What is the maximum length of an IPv4 address?",
        marks: 1,
        options: ["32 bits", "64 bits", "128 bits", "16 bits"],
        answer: "1"
      },
      {
        question: "Which topology provides highest redundancy?",
        marks: 1,
        options: ["Bus", "Star", "Ring", "Mesh"],
        answer: "4"
      },
      {
        question: "Which protocol is used to test network connectivity?",
        marks: 1,
        options: ["FTP", "Ping", "SMTP", "HTTP"],
        answer: "2"
      },
      {
        question: "Which port is used by FTP?",
        marks: 1,
        options: ["21", "22", "23", "25"],
        answer: "1"
      },
      {
        question: "Which device works at Network layer?",
        marks: 1,
        options: ["Switch", "Hub", "Router", "Repeater"],
        answer: "3"
      },
      {
        question: "Which protocol is used for remote login?",
        marks: 1,
        options: ["Telnet", "FTP", "HTTP", "DNS"],
        answer: "1"
      },
      {
        question: "Which layer converts bits into frames?",
        marks: 1,
        options: ["Physical", "Data Link", "Network", "Application"],
        answer: "2"
      },
      {
        question: "What does ICMP stand for?",
        marks: 1,
        options: ["Internet Control Message Protocol", "Internal Communication Management Protocol", "Internet Connection Message Process", "Integrated Control Management Program"],
        answer: "1"
      },
      {
        question: "Which protocol is used for network management?",
        marks: 1,
        options: ["SNMP", "SMTP", "FTP", "ARP"],
        answer: "1"
      },
      {
        question: "Which addressing is logical addressing?",
        marks: 1,
        options: ["MAC", "IP", "Port", "Physical"],
        answer: "2"
      },
      {
        question: "Which type of transmission allows both directions simultaneously?",
        marks: 1,
        options: ["Simplex", "Half-duplex", "Full-duplex", "Unicast"],
        answer: "3"
      },
      {
        question: "Which protocol uses port 25?",
        marks: 1,
        options: ["FTP", "SMTP", "HTTP", "SNMP"],
        answer: "2"
      },
      {
        question: "Which network covers a city?",
        marks: 1,
        options: ["LAN", "WAN", "MAN", "PAN"],
        answer: "3"
      },
      {
        question: "Which protocol is used in secure file transfer?",
        marks: 1,
        options: ["SFTP", "FTP", "HTTP", "SNMP"],
        answer: "1"
      },
      {
        question: "Which algorithm prevents looping in Ethernet networks?",
        marks: 1,
        options: ["RIP", "OSPF", "STP", "BGP"],
        answer: "3"
      },
      {
        question: "Which device connects different network architectures?",
        marks: 1,
        options: ["Bridge", "Gateway", "Hub", "Switch"],
        answer: "2"
      },
      {
        question: "Which IPv6 address length is used?",
        marks: 1,
        options: ["32 bits", "64 bits", "128 bits", "256 bits"],
        answer: "3"
      },
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Implement a Distance Vector Routing Algorithm Simulator.",
          marks: 15,
          constraints: [
            "Simulate routing table updates for multiple routers.",
            "Implement Bellman-Ford algorithm logic.",
            "Handle dynamic link cost changes.",
            "Display routing tables after each iteration.",
            "Do not use external graph libraries."
          ],
          sampleInput: {
            routers: ["A", "B", "C"],
            links: [
              ["A", "B", 1],
              ["B", "C", 2],
              ["A", "C", 4]
            ]
          },
          sampleOutput: "Final Routing Table for A: {A:0, B:1, C:3}"
        },
        {
          question: "Build a TCP Congestion Control Simulator.",
          marks: 15,
          constraints: [
            "Implement Slow Start, Congestion Avoidance, and Fast Recovery.",
            "Simulate packet transmission rounds.",
            "Track congestion window (cwnd) size.",
            "Simulate packet loss events.",
            "Do not use networking libraries."
          ],
          sampleInput: {
            totalRounds: 10,
            lossAtRound: 6,
            initialCwnd: 1
          },
          sampleOutput: "cwnd progression: [1,2,4,8,16,8,9,10,11,12]"
        },
        {
          question: "Develop a DNS Lookup and Caching System.",
          marks: 15,
          constraints: [
            "Simulate hierarchical DNS resolution.",
            "Implement local cache with TTL expiration.",
            "Track cache hits and misses.",
            "Support multiple domain queries.",
            "Do not call real DNS APIs."
          ],
          sampleInput: {
            queries: ["example.com", "openai.com", "example.com"],
            ttl: 60
          },
          sampleOutput: "Cache Hits: 1, Cache Misses: 2"
        },
        {
          question: "Create a Network Packet Analyzer.",
          marks: 15,
          constraints: [
            "Parse raw packet data (Ethernet, IP, TCP headers).",
            "Extract source and destination addresses.",
            "Identify protocol type.",
            "Count packets per protocol.",
            "Do not use packet analysis libraries like Wireshark APIs."
          ],
          sampleInput: {
            packets: [
              { protocol: "TCP", src: "192.168.1.2", dest: "192.168.1.5" },
              { protocol: "UDP", src: "192.168.1.3", dest: "192.168.1.6" }
            ]
          },
          sampleOutput: "TCP: 1, UDP: 1"
        },
        {
          question: "Simulate a CSMA/CD Protocol.",
          marks: 15,
          constraints: [
            "Simulate multiple nodes sharing a single channel.",
            "Detect collisions when two nodes transmit simultaneously.",
            "Implement exponential backoff algorithm.",
            "Track successful transmissions and collisions.",
            "Do not use concurrency libraries."
          ],
          sampleInput: {
            nodes: 4,
            transmissionAttempts: [1, 1, 2, 3]
          },
          sampleOutput: "Successful Transmissions: 3, Collisions: 1"
        }
      ]
    }
  },
  cn: {
    beginner: [
      {
        question: "What is computer architecture?",
        marks: 1,
        options: [
          "Set of categories and methods that specify the functioning, organisation, and implementation of computer systems",
          "Set of principles and methods that specify the functioning, organisation, and implementation of computer systems",
          "Set of functions and methods that specify the functioning, organisation, and implementation of computer systems",
          "None of the mentioned"
        ],
        answer: "2"
      },
      {
        question: "What is computer organization?",
        marks: 1,
        options: [
          "Structure and behaviour of a computer system as observed by the user",
          "Structure of a computer system as observed by the developer",
          "Structure and behaviour of a computer system as observed by the developer",
          "All of the mentioned"
        ],
        answer: "3"
      },
      {
        question: "Which of the following is a type of computer architecture?",
        marks: 1,
        options: [
          "Microarchitecture",
          "Harvard Architecture",
          "Von-Neumann Architecture",
          "All of the mentioned"
        ],
        answer: "4"
      },
      {
        question: "Which of the following is a type of architecture used in computers nowadays?",
        marks: 1,
        options: [
          "Microarchitecture",
          "Harvard Architecture",
          "Von-Neumann Architecture",
          "System Design"
        ],
        answer: "3"
      },
      {
        question: "Which of the following is the subcategories of computer architecture?",
        marks: 1,
        options: [
          "Microarchitecture",
          "Instruction set architecture",
          "Systems design",
          "All of the mentioned"
        ],
        answer: "4"
      },
      {
        question: "Which architecture is power efficient?",
        marks: 1,
        options: ["RISC", "ISA", "IANA", "CISC"],
        answer: "1"
      },
      {
        question: "What does CSA stand for?",
        marks: 1,
        options: [
          "Computer Service Architecture",
          "Computer Speed Addition",
          "Carry Save Addition",
          "None of the mentioned"
        ],
        answer: "3"
      },
      {
        question: "If an exception is raised and succeeding instructions are executed completely, the processor has:",
        marks: 1,
        options: [
          "Generation word",
          "Exception handling",
          "Imprecise exceptions",
          "None of the mentioned"
        ],
        answer: "3"
      },
      {
        question: "To reduce memory access time we use:",
        marks: 1,
        options: ["SDRAMs", "Heaps", "Caches", "Higher capacity RAMs"],
        answer: "3"
      },
      {
        question: "The IA-32 system follows which design?",
        marks: 1,
        options: ["CISC", "SIMD", "RISC", "None of the mentioned"],
        answer: "1"
      },
      {
        question: "Which architecture is suitable for a wide range of data types?",
        marks: 1,
        options: ["IA-32", "ARM", "ASUS firebird", "68000"],
        answer: "1"
      },
      {
        question: "In IA-32 architecture along with general flags, which conditional flags are provided?",
        marks: 1,
        options: ["TF", "IOPL", "IF", "All of the mentioned"],
        answer: "4"
      },
    ], intermediate: [
      {
        question: "The VLIW architecture follows which approach to achieve parallelism?",
        marks: 1,
        options: ["SISD", "MIMD", "MISD", "SIMD"],
        answer: "4"
      },
      {
        question: "What does VLIW stand for?",
        marks: 1,
        options: [
          "Very Long Instruction Width",
          "Very Large Instruction Word",
          "Very Long Instruction Width",
          "Very Long Instruction Word"
        ],
        answer: "4"
      },
      {
        question: "In CISC architecture most complex instructions are stored in:",
        marks: 1,
        options: ["CMOS", "Register", "Transistors", "Diodes"],
        answer: "1"
      },
      {
        question: "Both CISC and RISC were developed to reduce the:",
        marks: 1,
        options: ["Time delay", "Semantic gap", "Cost", "All of the mentioned"],
        answer: "2"
      },
      {
        question: "Different types of generating control signals are:",
        marks: 1,
        options: [
          "Hardwired",
          "Micro-instruction",
          "Micro-programmed",
          "Both Micro-programmed and Hardwired"
        ],
        answer: "4"
      },
      {
        question: "In a pipelined system, the value of S is approximately:",
        marks: 1,
        options: ["2", "~1", "~7", "2"],
        answer: "2"
      },
      {
        question: "Small extremely fast RAMs are called:",
        marks: 1,
        options: ["Heaps", "Accumulators", "Stacks", "Cache"],
        answer: "4"
      },
      {
        question: "For a finite number of instructions, which processor architecture provides faster execution?",
        marks: 1,
        options: ["ANSA", "Super-scalar", "ISA", "All of the mentioned"],
        answer: "2"
      },
      {
        question: "What is the full form of ISA?",
        marks: 1,
        options: [
          "Industry Standard Architecture",
          "International Standard Architecture",
          "International American Standard",
          "None of the mentioned"
        ],
        answer: "1"
      },
      {
        question: "What is the full form of CISC?",
        marks: 1,
        options: [
          "Complex Instruction Sequential Compilation",
          "Complete Instruction Sequential Compilation",
          "Computer Integrated Sequential Compiler",
          "Complex Instruction Set Computer"
        ],
        answer: "4"
      },
      {
        question: "Cells lose their state over time due to:",
        marks: 1,
        options: [
          "Use of Shift registers",
          "Lower voltage levels",
          "Usage of capacitors to store charge",
          "None of the mentioned"
        ],
        answer: "3"
      },
      {
        question: "To read multiple bytes of a row at the same time, we use:",
        marks: 1,
        options: ["Memory extension", "Cache", "Shift register", "Latch"],
        answer: "3"
      },
      {
        question: "Difference in address and data connection between DRAM and SDRAM is:",
        marks: 1,
        options: [
          "More address lines in SDRAM",
          "Usage of a buffer in SDRAM",
          "More number of pins in SDRAM",
          "None of the mentioned"
        ],
        answer: "2"
      },
      {
        question: "The chip can be disabled using:",
        marks: 1,
        options: ["ACPT", "RESET", "LOCK", "Chip select"],
        answer: "4"
      },
      {
        question: "Controller multiplexes addresses after getting which signal?",
        marks: 1,
        options: ["INTR", "ACK", "RESET", "Request"],
        answer: "4"
      },
      {
        question: "Data is transferred over RAMBUS as:",
        marks: 1,
        options: ["Blocks", "Swing voltages", "Bits", "Packets"],
        answer: "4"
      },
      {
        question: "Memory device similar to EEPROM but more cost effective:",
        marks: 1,
        options: ["CMOS", "Memory sticks", "Blue-ray devices", "Flash memory"],
        answer: "4"
      },
      {
        question: "Flash memory modules replacing hard disks are:",
        marks: 1,
        options: ["RIMM", "FIMM", "Flash drives", "DIMM"],
        answer: "3"
      },
      {
        question: "Drawback of building large memory with DRAM is:",
        marks: 1,
        options: [
          "Slow speed",
          "Large cost factor",
          "Inefficient organisation",
          "All of the mentioned"
        ],
        answer: "1"
      },
      {
        question: "In 4K-bit chip with 8 data lines and 19 external connections, number of address lines:",
        marks: 1,
        options: ["10", "12", "9", "8"],
        answer: "1"
      },
      {
        question: "What does ISO stand for?",
        marks: 1,
        options: [
          "International Software Organisation",
          "Industrial Software Organisation",
          "International Standards Organisation",
          "Industrial Standards Organisation"
        ],
        answer: "3"
      },
      {
        question: "Bit used to signify cache location is updated:",
        marks: 1,
        options: ["Flag bit", "Reference bit", "Update bit", "Dirty bit"],
        answer: "4"
      },
      {
        question: "During write operation if block not present in cache:",
        marks: 1,
        options: ["Write miss", "Write latency", "Write hit", "Write delay"],
        answer: "1"
      },
      {
        question: "In direct mapping, higher order 5 bits are used for:",
        marks: 1,
        options: ["Id", "Word", "Tag", "Block"],
        answer: "3"
      },
      {
        question: "Bit to indicate recently used block:",
        marks: 1,
        options: ["Reference bit", "Dirty bit", "Control bit", "Idol bit"],
        answer: "1"
      },
      {
        question: "Successful accesses to memory as a fraction is called:",
        marks: 1,
        options: ["Access rate", "Success rate", "Hit rate", "Miss rate"],
        answer: "3"
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Write a program to check whether a given number is a prime number or not.",
          marks: 5,
          options: [
            "Use a loop to check divisibility from 2 to n-1",
            "Use recursion only",
            "Use string comparison",
            "Use random number generation"
          ],
          answer: "1"
        },
        {
          question: "Write a program to reverse a given string.",
          marks: 5,
          options: [
            "Swap characters from start and end moving inward",
            "Multiply ASCII values",
            "Sort the string alphabetically",
            "Convert string to integer"
          ],
          answer: "1"
        },
        {
          question: "Write a program to find the factorial of a number using recursion.",
          marks: 5,
          options: [
            "Use a recursive function calling itself until n==0 or n==1",
            "Use only arrays",
            "Use file handling",
            "Use bitwise AND operator"
          ],
          answer: "1"
        },
        {
          question: "Write a program to find the largest element in an array.",
          marks: 5,
          options: [
            "Traverse the array and compare each element",
            "Multiply all elements",
            "Reverse the array",
            "Convert array into string"
          ],
          answer: "1"
        },
        {
          question: "Write a program to check whether a given year is a leap year.",
          marks: 5,
          options: [
            "Check divisibility by 4, 100, and 400",
            "Check if year is odd",
            "Check if year is divisible by 10",
            "Check if year is prime"
          ],
          answer: "1"
        }
      ]
    }
  },
  cloud: {
    beginner: [
      {
        question: "What does IaaS stand for?",
        marks: 1,
        options: ["Infrastructure as a Service", "Internet as a Service", "Integration as a Service", "Interface as a Service"],
        answer: "1"
      },
      {
        question: "Which company provides AWS?",
        marks: 1,
        options: ["Google", "Microsoft", "Amazon", "IBM"],
        answer: "3"
      },
      {
        question: "Which cloud model is accessible to the general public?",
        marks: 1,
        options: ["Private Cloud", "Public Cloud", "Hybrid Cloud", "Community Cloud"],
        answer: "2"
      },
      {
        question: "Which service model provides ready-to-use software over the internet?",
        marks: 1,
        options: ["IaaS", "PaaS", "SaaS", "NaaS"],
        answer: "3"
      },
      {
        question: "Which of the following is an example of SaaS?",
        marks: 1,
        options: ["Google Workspace", "Amazon EC2", "Microsoft Azure VM", "Docker Engine"],
        answer: "1"
      },
      {
        question: "Virtual machines run on which technology?",
        marks: 1,
        options: ["Compiler", "Hypervisor", "Firewall", "Router"],
        answer: "2"
      },
      {
        question: "Which cloud model combines public and private clouds?",
        marks: 1,
        options: ["Community", "Hybrid", "Public", "Dedicated"],
        answer: "2"
      },
      {
        question: "Which feature allows cloud resources to scale up and down?",
        marks: 1,
        options: ["Portability", "Elasticity", "Latency", "Firewall"],
        answer: "2"
      },
      {
        question: "Which of the following is a PaaS provider?",
        marks: 1,
        options: ["Heroku", "Dropbox", "Slack", "Zoom"],
        answer: "1"
      },
      {
        question: "Cloud computing reduces which type of cost?",
        marks: 1,
        options: ["Operational cost", "Capital expenditure", "Maintenance cost", "All of the mentioned"],
        answer: "2"
      },
      {
        question: "Which protocol is commonly used to access cloud services securely?",
        marks: 1,
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        answer: "3"
      },
      {
        question: "Which term refers to sharing resources among multiple users?",
        marks: 1,
        options: ["Virtualization", "Multi-tenancy", "Scalability", "Redundancy"],
        answer: "2"
      },
      {
        question: "Which of the following is cloud storage?",
        marks: 1,
        options: ["Google Drive", "RAM", "CPU Cache", "Hard Disk BIOS"],
        answer: "1"
      },
      {
        question: "Which service model provides runtime environment for developers?",
        marks: 1,
        options: ["SaaS", "IaaS", "PaaS", "DaaS"],
        answer: "3"
      },
      {
        question: "Which cloud characteristic ensures high availability?",
        marks: 1,
        options: ["Redundancy", "Latency", "Packet loss", "Downtime"],
        answer: "1"
      },
      {
        question: "Which deployment model is owned by a single organization?",
        marks: 1,
        options: ["Public", "Hybrid", "Private", "Community"],
        answer: "3"
      },
      {
        question: "Which cloud concept allows pay-as-you-go pricing?",
        marks: 1,
        options: ["Subscription", "Utility computing", "Batch processing", "Grid computing"],
        answer: "2"
      },
      {
        question: "Which AWS service provides virtual servers?",
        marks: 1,
        options: ["S3", "EC2", "RDS", "Lambda"],
        answer: "2"
      },
      {
        question: "Which Azure service provides virtual machines?",
        marks: 1,
        options: ["Azure VM", "Azure SQL", "Azure DevOps", "Azure AD"],
        answer: "1"
      },
      {
        question: "Which factor is most critical in cloud security?",
        marks: 1,
        options: ["Color scheme", "Encryption", "Font size", "Theme"],
        answer: "2"
      },
      {
        question: "Which storage type is object-based?",
        marks: 1,
        options: ["Block storage", "File storage", "Object storage", "Cache storage"],
        answer: "3"
      },
      {
        question: "Which service automatically scales based on demand?",
        marks: 1,
        options: ["Auto Scaling", "Firewall", "DNS", "Proxy"],
        answer: "1"
      },
      {
        question: "Which cloud provider offers Google Cloud Platform?",
        marks: 1,
        options: ["Amazon", "Microsoft", "Google", "Oracle"],
        answer: "3"
      },
      {
        question: "Which technology enables containerization?",
        marks: 1,
        options: ["VMware", "Docker", "BIOS", "RAID"],
        answer: "2"
      },
      {
        question: "Which cloud concept ensures disaster recovery?",
        marks: 1,
        options: ["Backup", "Firewall", "Latency", "Bandwidth"],
        answer: "1"
      }
    ], intermediate: [
      {
        question: "Which consistency model guarantees strong data consistency?",
        marks: 1,
        options: ["Eventual consistency", "Strong consistency", "Weak consistency", "Causal consistency"],
        answer: "2"
      },
      {
        question: "Which AWS service is serverless?",
        marks: 1,
        options: ["EC2", "Lambda", "S3 Glacier", "EBS"],
        answer: "2"
      },
      {
        question: "Which architecture is commonly used in cloud-native applications?",
        marks: 1,
        options: ["Monolithic", "Microservices", "Standalone", "Centralized"],
        answer: "2"
      },
      {
        question: "CAP theorem includes which three properties?",
        marks: 1,
        options: ["Consistency, Availability, Partition tolerance", "Cost, Access, Performance", "Control, Access, Portability", "Cache, API, Proxy"],
        answer: "1"
      },
      {
        question: "Which storage type is best for databases?",
        marks: 1,
        options: ["Object storage", "Block storage", "Archive storage", "Cold storage"],
        answer: "2"
      },
      {
        question: "Which AWS service provides NoSQL database?",
        marks: 1,
        options: ["RDS", "DynamoDB", "Aurora", "Redshift"],
        answer: "2"
      },
      {
        question: "Which technique isolates tenants in cloud?",
        marks: 1,
        options: ["Virtualization", "Compression", "Encryption", "Replication"],
        answer: "1"
      },
      {
        question: "Which attack targets cloud APIs?",
        marks: 1,
        options: ["SQL injection", "Man-in-the-middle", "DDoS", "All of the mentioned"],
        answer: "4"
      },
      {
        question: "Which protocol secures cloud communication?",
        marks: 1,
        options: ["SSL/TLS", "FTP", "Telnet", "ARP"],
        answer: "1"
      },
      {
        question: "Which service provides container orchestration?",
        marks: 1,
        options: ["Kubernetes", "EC2", "S3", "CloudFront"],
        answer: "1"
      },
      {
        question: "Which AWS service provides CDN?",
        marks: 1,
        options: ["CloudFront", "Route53", "IAM", "VPC"],
        answer: "1"
      },
      {
        question: "Which cloud model offers highest security control?",
        marks: 1,
        options: ["Public", "Hybrid", "Private", "Community"],
        answer: "3"
      },
      {
        question: "Which metric measures cloud SLA performance?",
        marks: 1,
        options: ["Uptime percentage", "Color depth", "Resolution", "Bitrate"],
        answer: "1"
      },
      {
        question: "Which Azure service manages identities?",
        marks: 1,
        options: ["Azure AD", "Azure VM", "Azure Blob", "Azure DevTest"],
        answer: "1"
      },
      {
        question: "Which concept reduces vendor lock-in?",
        marks: 1,
        options: ["Portability", "Latency", "Redundancy", "Downtime"],
        answer: "1"
      },
      {
        question: "Which deployment uses multiple cloud providers?",
        marks: 1,
        options: ["Hybrid cloud", "Multi-cloud", "Private cloud", "Edge cloud"],
        answer: "2"
      },
      {
        question: "Which service is used for Infrastructure as Code?",
        marks: 1,
        options: ["Terraform", "Photoshop", "Excel", "Word"],
        answer: "1"
      },
      {
        question: "Which database model is used in cloud big data systems?",
        marks: 1,
        options: ["Relational only", "NoSQL", "Hierarchical only", "Network only"],
        answer: "2"
      },
      {
        question: "Which architecture improves fault tolerance?",
        marks: 1,
        options: ["Single server", "Distributed system", "Standalone PC", "Offline mode"],
        answer: "2"
      },
      {
        question: "Which AWS service handles identity and access management?",
        marks: 1,
        options: ["IAM", "EC2", "Lambda", "S3"],
        answer: "1"
      },
      {
        question: "Which tool monitors AWS resources?",
        marks: 1,
        options: ["CloudWatch", "CloudTrail", "Config", "Inspector"],
        answer: "1"
      },
      {
        question: "Which encryption type protects data at rest?",
        marks: 1,
        options: ["AES", "SMTP", "HTTP", "FTP"],
        answer: "1"
      },
      {
        question: "Which architecture distributes load automatically?",
        marks: 1,
        options: ["Load Balancer", "Single node", "Manual routing", "Firewall"],
        answer: "1"
      },
      {
        question: "Which cloud concept improves application resilience?",
        marks: 1,
        options: ["Auto-healing", "Downtime", "Latency", "Packet loss"],
        answer: "1"
      },
      {
        question: "Which cloud approach deploys apps closer to users?",
        marks: 1,
        options: ["Edge computing", "Centralized computing", "Offline computing", "Batch computing"],
        answer: "1"
      }
    ], advanced: {
      mcqs: [], coding: [
        {
          question: "Design and Implement a Cloud Auto-Scaling System.",
          marks: 15,
          constraints: [
            "Simulate CPU utilization monitoring.",
            "Automatically scale instances up when CPU > 70%.",
            "Scale down when CPU < 30%.",
            "Maintain minimum and maximum instance limits.",
            "Do not use real cloud provider SDKs."
          ],
          sampleInput: {
            cpuMetrics: [45, 72, 85, 60, 25, 20, 90],
            minInstances: 2,
            maxInstances: 5
          },
          sampleOutput: "Instance Scaling Log: [2,3,4,4,3,2,3]"
        },
        {
          question: "Build a Multi-Tenant Cloud Resource Allocation System.",
          marks: 15,
          constraints: [
            "Support multiple tenants requesting CPU and memory.",
            "Isolate resources between tenants.",
            "Reject allocation if resources exceed available capacity.",
            "Track resource usage per tenant.",
            "Do not use database libraries."
          ],
          sampleInput: {
            totalCPU: 16,
            totalMemory: 64,
            requests: [
              { tenant: "A", cpu: 4, memory: 16 },
              { tenant: "B", cpu: 8, memory: 32 }
            ]
          },
          sampleOutput: "Allocation Successful for A and B. Remaining CPU: 4, Memory: 16"
        },
        {
          question: "Implement a Distributed File Storage Simulator.",
          marks: 15,
          constraints: [
            "Split files into blocks.",
            "Replicate each block across 3 nodes.",
            "Simulate node failure and recovery.",
            "Ensure data availability after failure.",
            "Do not use external distributed system frameworks."
          ],
          sampleInput: {
            fileSizeMB: 300,
            blockSizeMB: 100,
            nodes: 5,
            failedNode: 2
          },
          sampleOutput: "All blocks recovered successfully after node failure."
        },
        {
          question: "Create a Serverless Function Execution Simulator.",
          marks: 15,
          constraints: [
            "Simulate event-triggered function execution.",
            "Track execution time and billing duration.",
            "Implement cold start delay logic.",
            "Support concurrent executions.",
            "Do not call actual cloud APIs."
          ],
          sampleInput: {
            events: 5,
            executionTimeMs: 120,
            coldStartDelayMs: 200
          },
          sampleOutput: "Total Invocations: 5, Total Billing Time: 800ms"
        },
        {
          question: "Develop a Cloud Load Balancer Simulation.",
          marks: 15,
          constraints: [
            "Distribute incoming requests among servers.",
            "Implement Round Robin and Least Connections algorithms.",
            "Handle server failure detection.",
            "Track response times.",
            "Do not use built-in load balancing libraries."
          ],
          sampleInput: {
            servers: ["S1", "S2", "S3"],
            requests: 6,
            algorithm: "RoundRobin"
          },
          sampleOutput: "Request Distribution: S1-2, S2-2, S3-2"
        }
      ]
    }
  },
};
