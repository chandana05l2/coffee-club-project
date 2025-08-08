import React from "react";
import Layout from "./../components/Layout/Layout";
import { Link } from "react-router-dom";
import "../styles/HomeStyles.css";

const Home = () => {
  return (
    <Layout>
      <div className="home" style={{ backgroundImage: `url(${"https://png.pngtree.com/png-clipart/20240107/original/pngtree-cup-of-coffee-png-image_14046337.png"})` }}>
        <div className="headerContainer">
          <h1>CoffeeCloud</h1>
          <p>Best coffee In India</p>
          <Link to="/menu">
            <button>ORDER NOW</button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};
export default Home;
