import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dialog,
  Notification,
  Select,
  Input,
  toast,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import TableSearchBar from "components/ui/TableSearchBar";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { HiEye } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const userTypeOptions = [
  { value: "accepted", label: "Accepted" },
  { value: "pending", label: "Pending" },
];

const Properties = () => {
  const [loading, setLoading] = useState(true);
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [refresh, setRefresh] = useState(false);

  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const [selectedFilter, setSelectedFilter] = useState(
    userTypeOptions[0].value
  );
  const [actionType, setActionType] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
  }, [search, page, limit, refresh, selectedFilter]);

  const fetchProperties = () => {
    setLoading(true);
    const params = {
      page: page > 0 ? page - 1 : 0,
      limit,
      filter: selectedFilter,
      ...(search && { search }),
    };

    getApi(APIS.PROPERTY_LIST, params)
      .then((res) => {
        setProperties(res?.data?.data || []);
        setTotalCount(res?.data?.total || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const handleStatusUpdate = async (newStatus) => {
    if (!selectedProperty) return;

    if (newStatus === "Rejected" && !rejectionReason.trim()) {
      toast.push(
        <Notification type="danger">
          Please provide a reason for rejecting this property.
        </Notification>
      );
      return;
    }

    const payload = {
      propertyId: selectedProperty._id,
      status: newStatus,
      reason: newStatus === "Accepted" ? "" : rejectionReason,
    };

    const res = await putApi(APIS.TOGGLE_PROPERTY_STATUS, payload);

    if (res) {
      toast.push(
        <Notification type="success">
          Property has been {newStatus.toLowerCase()} successfully.
        </Notification>
      );
      handleCloseModal();
      setRefresh((prev) => !prev);
    }
  };

  const handleCloseModal = () => {
    setShowStatusModal(false);
    setSelectedProperty(null);
    setRejectionReason("");
    setActionType(null);
  };

  const handleFilterChange = (option) => {
    if (option) {
      setSelectedFilter(option.value);
      setPage(0);
    }
  };

  //   const columns = [
  //     {
  //       Header: "Property Title",
  //       accessor: "title",
  //       Cell: ({ row }) => (
  //         <div className="font-semibold capitalize text-gray-800">
  //           {row.original.title || "Untitled Property"}
  //         </div>
  //       ),
  //     },
  //     {
  //       Header: "Host",
  //       accessor: "user.name",
  //       Cell: ({ row }) => {
  //         const user = row.original.user;
  //         return (
  //           <div className="flex items-center gap-2">
  //             <Avatar src={user?.image} shape="circle" size={30}>
  //               {user?.name?.charAt(0)?.toUpperCase()}
  //             </Avatar>
  //             <span className="capitalize">{user?.name || "-"}</span>
  //           </div>
  //         );
  //       },
  //     },
  //     {
  //       Header: "Price",
  //       accessor: "basePrice",
  //       Cell: ({ row }) => <span>${row.original.basePrice || 0}</span>,
  //     },
  //     {
  //       Header: "Status",
  //       accessor: "adminStatus",
  //       Cell: ({ row }) => {
  //         const status = row.original.adminStatus;

  //         if (status === "Pending") {
  //           return (
  //             <Button
  //               size="xs"
  //               variant="twoTone"
  //               className="bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100"
  //               onClick={() => {
  //                 setSelectedProperty(row.original);
  //                 setShowStatusModal(true);
  //               }}
  //             >
  //               Review Submission
  //             </Button>
  //           );
  //         }

  //         const statusStyles = {
  //           Accepted: "bg-green-100 text-green-700",
  //           Rejected: "bg-red-100 text-red-700",
  //         };

  //         return (
  //           <span
  //             className={`px-2 py-1 rounded text-xs font-bold ${
  //               statusStyles[status] || "bg-gray-100"
  //             }`}
  //           >
  //             {status}
  //           </span>
  //         );
  //       },
  //     },
  //   ];
  const columns = [
    {
      Header: "Property Title",
      accessor: "title",
      Cell: ({ row }) => (
        <div className="font-semibold capitalize">
          {row.original.title || "Untitled Property"}
        </div>
      ),
    },
    {
      Header: "Host",
      accessor: "user.name",
      Cell: ({ row }) => {
        const user = row.original.user;
        return (
          <div className="flex items-center gap-2">
            <Avatar
              src={user?.image}
              shape="circle"
              size={35}
              className="border border-gray-200"
            >
              {user?.name?.charAt(0)?.toUpperCase()}
            </Avatar>
            <span className="capitalize">{user?.name || "-"}</span>
          </div>
        );
      },
    },
    {
      Header: "Category",
      accessor: "placeCategory",
      Cell: ({ row }) => row.original.placeCategory || "-",
    },
    {
      Header: "Price",
      accessor: "basePrice",
      Cell: ({ row }) => (
        <div className="font-medium">
          ${row.original.basePrice || 0}
          <span className="text-xs text-gray-400"> /night</span>
        </div>
      ),
    },
    {
      Header: "Location",
      accessor: "address.city",
      Cell: ({ row }) => row.original.address?.city || "N/A",
    },
    {
      Header: "Serial ID",
      accessor: "serialId",
      Cell: ({ row }) => (
        <code className="text-xs">{row.original.serialId}</code>
      ),
    },
    {
      Header: "Action",
      accessor: "adminStatus",
      Cell: ({ row }) => {
        const property = row.original;
        const status = property.adminStatus;

        if (status === "Pending") {
          return (
            <Button
              size="sm"
              variant="twoTone"
              className="bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100"
              onClick={() => {
                setSelectedProperty(property);
                setShowStatusModal(true);
              }}
            >
              Review Pending
            </Button>
          );
        }

        return (
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
              status === "Accepted"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {status}
          </span>
        );
      },
    },
    {
      Header: "Status",
      accessor: "isActive",

      Cell: ({ row }) => {
        const property = row.original;
        const isActive = property.adminStatus;

        return (
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
              isActive === "Accepted"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {isActive ? "Active" : "Inactive"}
          </span>
        );
      },
    },
    {
      Header: "More Actions",
      id: "actions",
      accessor: (row) => row,
      Cell: ({ row }) => {
        const user = row.original;

        return (
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="link"
              onClick={() => navigate(`/app/properties/${user._id}`)}
            >
              <HiEye size={20} />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div className="md:flex justify-between items-center mb-6 gap-4">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <span className="text-sm font-medium">Filter Status:</span>
          <Select
            size="sm"
            options={userTypeOptions}
            value={userTypeOptions.find((o) => o.value === selectedFilter)}
            onChange={handleFilterChange}
            className="w-40"
          />
        </div>
      </div>

      <AdaptableCard>
        <DataTable
          columns={columns}
          data={properties}
          loading={loading}
          pagingData={{
            pageIndex: page,
            pageSize: limit,
            total: totalCount,
          }}
          onPaginationChange={setPage}
          onSelectChange={setLimit}
        />
      </AdaptableCard>

      <Dialog
        isOpen={showStatusModal}
        onClose={handleCloseModal}
        title="Review Property Submission"
        width={480}
      >
        <div className="flex flex-col gap-4">
          {/* Info */}
          <div>Are you sure you want to review this property?</div>

          {/* Reason (only for reject) */}
          {actionType === "Rejected" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rejection Reason
              </label>
              <Input
                textArea
                rows={3}
                placeholder="Enter rejection reason"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />
            </div>
          )}

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              className="bg-red-500 hover:bg-red-600 text-white border-none"
              onClick={() => {
                if (actionType !== "Rejected") {
                  setActionType("Rejected");
                  return;
                }
                handleStatusUpdate("Rejected");
              }}
            >
              Reject
            </Button>

            <Button
              variant="solid"
              className="bg-green-600 hover:bg-green-700 border-none"
              onClick={() => handleStatusUpdate("Accepted")}
            >
              Accept
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default Properties;
