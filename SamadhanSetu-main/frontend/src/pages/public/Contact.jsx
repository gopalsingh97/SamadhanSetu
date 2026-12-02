import { Link } from 'react-router-dom';
import '../../App.css';
function Contact(){return <section className="section content-page"><div className="section-heading"><span className="section-label">CONTACT</span><h1>Get in touch with SamadhanSetu</h1><p>For project questions, collaboration ideas or platform feedback, use the citizen portal to submit a community issue or create an account to get started.</p><div className="hero-actions" style={{justifyContent:'center'}}><Link to="/signup" className="btn btn-primary">Create an Account</Link><Link to="/how-it-works" className="btn btn-secondary">How It Works</Link></div></div></section>}
export default Contact;
