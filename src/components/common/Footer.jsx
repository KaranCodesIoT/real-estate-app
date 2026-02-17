const Footer = () => {
  return (
    <div className="bg-dark text-white p-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>About</h5>
            <p>Connecting skilled professionals with clients.</p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <p>Home</p>
            <p>Services</p>
            <p>Jobs</p>
          </div>

          <div className="col-md-4">
            <h5>Contact</h5>
            <p>Email: support@platform.com</p>
            <p>Phone: +91 XXXXX XXXXX</p>
          </div>
        </div>

        <hr />
        <p className="text-center">© 2026 SkillConnect Platform</p>
      </div>
    </div>
  );
};

export default Footer;
