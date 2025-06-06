import React, { useEffect, useState } from "react";
import { Loading } from "components/shared";
import ProjectDashboardHeader from "./components/salesDashboardHeader";
import { getApi } from "services/CommonService";
import { APIS } from "constants/api.constant";

const ProjectDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [myTasksData, setMyTasksData] = useState(null);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    try {
      const res = await getApi(APIS.GET_DASHBOARD_DETAILS);
      setMyTasksData(res?.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <Loading loading={loading}>
        <ProjectDashboardHeader dashboardData={myTasksData} />
        <div className="flex flex-col">
          <div className="flex flex-col gap-4">
            <div className="xl:w-[380px]"></div>
          </div>
        </div>
      </Loading>
    </div>
  );
};

export default ProjectDashboard;
