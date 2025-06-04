import React, { useEffect, useState } from "react";
import { Avatar, Button, Notification, Select, toast } from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { HiOutlinePencil, HiOutlinePlusCircle } from "react-icons/hi";
import TableSearchBar from "components/ui/TableSearchBar";
import { statusOptions } from "views/account/KycForm/constants";

const Movies = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(statusOptions[0].value);

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, search, status]); // Added 'status' to dependencies

  const fetchSubscriptions = () => {
    setLoading(true);
    const params = { page: !!page ? page - 1 : 0, limit };

    if (status) {
      params.status = status;
    }
    if (search) {
      params.search = search;
    }

    getApi(APIS.UPLOADS, params)
      .then((res) => {
        setSubscriptions(res?.data || []);
        setTotalCount(res?.totalRecords || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const columns = [
    {
      Header: "Movie Banner",
      accessor: "banner.url",
      Cell: ({ row }) => (
        <div className="flex items-center">
          {row.original.banner?.url ? (
            <Avatar src={row.original.banner.url} shape="circle" />
          ) : (
            <Avatar icon={<HiOutlinePlusCircle />} shape="circle" />
          )}
        </div>
      ),
    },
    {
      Header: "Submitter Name",
      accessor: "submitter.firstName",
      Cell: ({ row }) =>
        `${row.original.submitter?.firstName || ""} ${
          row.original.submitter?.lastName || ""
        }`,
    },
    {
      Header: "Project Title",
      accessor: "project.title",
      Cell: ({ value }) => `${value || "N/A"}`,
    },
    {
      Header: "Project Type",
      accessor: "project.projectType",
      Cell: ({ value }) => `${value || "N/A"}`,
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: ({ value }) => {
        return <span className={`capitalize`}>{value || "N/A"}</span>;
      },
    },
    {
      Header: "Edit Movie",
      id: "actions",
      Cell: ({ row }) => {
        return (
          <div className="flex gap-2">
            <Button size="sm" variant="outline" icon={<HiOutlinePencil />}>
              Edit
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div className="flex flex-col md:flex-row  md:justify-between gap-3 md:gap-4 mb-4">
        <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3">
          <TableSearchBar
            onChange={(query) => {
              setSearch(query);
              setPage(0);
            }}
          />
          <Select
            options={statusOptions}
            placeholder="Select Status"
            value={
              status ? statusOptions.find((opt) => opt.value === status) : null
            }
            onChange={(option) => {
              setStatus(option ? option.value : "");
              setPage(0);
            }}
            style={{
              control: (base) => ({
                ...base,
                width: "150px",
                height: "36px !important",
                minHeight: "36px !important",
              }),
            }}
          />
        </div>

        <div className="mt-2 md:mt-0">
          <Button size="sm" variant="solid" icon={<HiOutlinePlusCircle />}>
            Add Movie
          </Button>
        </div>
      </div>

      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={columns}
          data={subscriptions}
          loading={loading}
          skeletonAvatarColumns={[1]}
          skeletonAvatarProps={{ width: 28, height: 28 }}
          pagingData={{ pageIndex: page, pageSize: limit, total: totalCount }}
          onPaginationChange={setPage}
          onSelectChange={setLimit}
        />
      </AdaptableCard>
    </>
  );
};

export default Movies;
