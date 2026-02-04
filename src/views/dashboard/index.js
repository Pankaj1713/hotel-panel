import React, { useEffect, useState } from "react";
import { Loading } from "components/shared";
import ProjectDashboardHeader from "./components/salesDashboardHeader";
import { getApi } from "services/CommonService";
import { APIS } from "constants/api.constant";

const ProjectDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    try {
      const res = await getApi(APIS.GET_DASHBOARD_DETAILS);
      setDashboardData(res?.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  console.log({ dashboardData });

  return (
    <div className="flex flex-col h-full">
      <Loading loading={loading}>
        {/* <div className="flex justify-between mb-4">
          <div>
            <DatePicker
              value={monthDate}
              onChange={(date) => setMonthDate(date)}
              dateFormat="MMMM yyyy"
              showMonthYearPicker
              maxDate={new Date()}
              placeholderText="Select Month"
            />
          </div>
        </div> */}
        <ProjectDashboardHeader dashboardData={dashboardData} />
      </Loading>
    </div>
  );
};

export default ProjectDashboard;
