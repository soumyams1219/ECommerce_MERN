const Footer = () => {
    return (
    <>
    <footer className="bg-dark text-white mt-5">
      <div className="container py-4">
        <div className="row">

        
          <div className="col-md-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centurie
          </div>

          
          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white">Home</a></li>
              <li><a href="/" className="text-white">Products</a></li>
            </ul>
          </div>

        
          <div className="col-md-4">
            <h5>Contact</h5>
            <p>Email: contact@shop.com</p>
            <p>Phone: +91 9876543210</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 Shop. All rights reserved.
        </p>
      </div>
    </footer>
    </>
    );
};
export default Footer;