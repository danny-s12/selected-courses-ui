function SelectedCoursePage() {
  return (
    <div className="page">
      <div className="container">
        <div className="sidebar">
          <h3>My Collections</h3>

          <ul>
            <li className="active">UI/UX Design</li>
            <li>Web Development</li>
            <li>Data Science</li>
          </ul>
        </div>

        <div className="main">
          <h1>UI/UX Design Course</h1>

          <p className="description">
            Learn to design intuitive user interfaces and experiences using
            wireframing, prototyping, and usability testing.
          </p>

          <img
            src="https://images.unsplash.com/photo-1587614203976-365c74645e83"
            alt="course"
            className="course-image"
          />

          <h2>Modules</h2>

          <div className="module">01. Introduction to UX</div>
          <div className="module">02. Wireframing</div>
          <div className="module">03. Prototyping</div>
        </div>

        <div className="right">
          <div className="card">
            <p>
              Duration: <b>2 Weeks</b>
            </p>
            <p>
              Students: <b>156</b>
            </p>
            <p>
              Lessons: <b>20</b>
            </p>

            <h2 className="price">₹2999</h2>

            <button className="start-btn">Start Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SelectedCoursePage;
