import React,
{
  useEffect,
  useState
}
from "react";

import API
from "../services/api";

import Navbar
from "../components/Navbar";

import DashboardChart
from "../components/DashboardChart";

function Dashboard() {

  const [data, setData] =
    useState({
      totalItems: 0,
      lowStockCount: 0,
      expiringSoonCount: 0,
      categoryStats: {}
    });

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard =
    async () => {

      try {

        const res =
          await API.get(
            "/dashboard"
          );

        console.log(
          "Dashboard Data:",
          res.data
        );

        setData(
          res.data
        );

      } catch (error) {

        console.error(
          "Dashboard Error:",
          error.response?.data ||
          error.message
        );

      }

    };

  return (

    <>
      <Navbar />

      <div className="dashboard">

        <div className="dashboard-header">

          <h1>
            Smart Grocery Inventory Dashboard
          </h1>

          <p>
            Track inventory,
            low stock alerts,
            expiry monitoring
            and category analytics.
          </p>

        </div>

        <div className="stats-grid">

          <div className="stat-card">

            <h3>
              Total Items
            </h3>

            <h1>
              {data.totalItems}
            </h1>

          </div>

          <div className="stat-card">

            <h3>
              Low Stock
            </h3>

            <h1>
              {data.lowStockCount}
            </h1>

          </div>

          <div className="stat-card">

            <h3>
              Expiring Soon
            </h3>

            <h1>
              {data.expiringSoonCount}
            </h1>

          </div>

        </div>

        <div className="dashboard-bottom">

          <DashboardChart
            categoryStats={
              data.categoryStats
            }
          />

          <div className="category-card">

            <h2>
              Category Summary
            </h2>

            {Object.keys(
              data.categoryStats || {}
            ).length === 0 ? (

              <p>
                No Categories Found
              </p>

            ) : (

              Object.entries(
                data.categoryStats
              ).map(
                ([category, count]) => (

                  <div
                    key={category}
                    className="category-row"
                  >

                    <span>
                      {category}
                    </span>

                    <strong>
                      {count}
                    </strong>

                  </div>

                )
              )

            )}

          </div>

        </div>

      </div>

    </>

  );

}

export default Dashboard;