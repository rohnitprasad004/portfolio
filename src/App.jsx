function App() {
  return (
    <div style={{ padding: "30px", fontFamily: "Arial", maxWidth: "800px", margin: "auto" }}>
      
      <h1>Rohnit Prasad</h1>
      <h3>Full Stack Developer | ML Engineer</h3>

      <hr />

      <h2>About</h2>
      <p>
        I build AI systems and web applications. Recently worked on EMG-based gait 
        classification using deep learning models like CNN, LSTM, and Transformers.
      </p>

      <h2>Projects</h2>
      <div style={{ marginBottom: "20px" }}>
        <h3>AI Gait Analysis System</h3>
        <p>
          Developed a deep learning pipeline to classify gait patterns using EMG signals.
          Compared CNN, CNN-LSTM, and Transformer models, achieving ~88% accuracy.
        </p>
        <a 
          href="https://github.com/rohnitprasad004/ai-gait-analysis" 
          target="_blank"
        >
          🔗 View Project on GitHub
        </a>
      </div>

      <h2>Courses & Learning</h2>
      <ul>
        <li>
          <a href="https://github.com/rohnitprasad004/deep-learning-specialization">
            Deep Learning Specialization
          </a>
        </li>
        <li>
          <a href="https://github.com/rohnitprasad004/pytorch">
            PyTorch Practice & Implementations
          </a>
        </li>
      </ul>

      <h2>Contact</h2>
      <p>Email: 23051615@kiit.ac.in</p>
      <p>
        GitHub: 
        <a href="https://github.com/rohnitprasad004">
          https://github.com/rohnitprasad004
        </a>
      </p>

    </div>
  );
}

export default App;