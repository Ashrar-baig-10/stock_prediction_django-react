import { useEffect } from "react";
import axiosinstance from "../axiosInstance";

function Dashboard() {
  //   const accessToken = localStorage.getItem("accessToken");
  useEffect(() => {
    const fetchProtetedData = async () => {
      try {
        const response = await axiosinstance.get("protected-view/");
        console.log("Success", response);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };
    fetchProtetedData();
  }, []);
  return <div className="">Dashboard</div>;
}

export default Dashboard;
