import styles from "./DashboardHackathonCards.module.css";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function DashboardHackathonCards() {

  const [hackathons, setHackathons] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const fetchHackathons = async () => {
      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
<<<<<<< HEAD
          `${process.env.REACT_APP_API_URL}/api/register/registered?email=${email}`
=======
          "http://localhost:8003/api/hackathons/my-hackathons",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
>>>>>>> 4fa4aa1 (everything done)
        );

        setHackathons(res.data.hackathons || []);

      } catch (err) {
        console.error("Failed to fetch hackathons", err);
      }
    };

    fetchHackathons();

  }, []);

  return (
    <div className={styles.section}>

      {/* Header */}
      <div className={styles.header}>
        <div>
          <h2>My Hackathons</h2>
          <p>Hackathons created by you</p>
        </div>
      </div>

      {/* Cards */}
      <div className={styles.wrapper}>

        {hackathons.length === 0 && (
          <p>No hackathons created yet</p>
        )}

        {hackathons.slice(0, 3).map((item) => (

          <div className={styles.card} key={item._id}>

            <div className={styles.topTags}>
              <span className={styles.dateTag}>
                {item.hackathonStart
                  ? new Date(item.hackathonStart).toDateString()
                  : "TBA"}
              </span>

              <span className={styles.modeTag}>
                {item.mode?.toUpperCase()}
              </span>
            </div>

            <h3>{item.name}</h3>

            <p>{item.theme}</p>

            <button
              className={styles.button}
              onClick={() => navigate(`/hackthondetails/${item._id}`)}
            >
              Explore Hackathon <ArrowRight size={16} />
            </button>

          </div>

        ))}

      </div>
    </div>
  );
}
