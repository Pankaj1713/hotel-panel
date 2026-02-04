import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dialog,
  Notification,
  Select,
  toast,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import TableSearchBar from "components/ui/TableSearchBar";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";

const userTypeOptions = [
  { value: "user", label: "User" },
  { value: "host", label: "Host" },
];

const Properties = () => {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedType, setSelectedType] = useState(userTypeOptions[0].value);

  useEffect(() => {
    fetchUsers();
  }, [search, page, limit, refresh, selectedType]);

  const fetchUsers = () => {
    setLoading(true);
    const params = {
      page: !!page ? page - 1 : 0,
      limit,
      userType: selectedType,
    };

    if (search) {
      params.search = search;
    }

    getApi(APIS.USERS_LIST, params)
      .then((res) => {
        setUsers(res?.data?.data || []);
        setTotalCount(res?.data?.total || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const handleBlockUnblock = async (user, isDelete = false) => {
    try {
      const payload = {
        userId: user._id,
      };

      const res = await putApi(APIS.BLOCK, payload);

      if (res) {
        toast.push(<Notification type="success">{res?.message}</Notification>);
        setShowBlockModal(false);
        setRefresh((prev) => !prev);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleUserTypeChange = (option) => {
    if (option) {
      setSelectedType(option.value);
    }
  };

  const columns = [
    {
      Header: "Profile Image",
      accessor: "image",
      Cell: ({ row }) => {
        const { image, name } = row.original;
        return (
          <Avatar
            src={image}
            shape="circle"
            size={40}
            className="border border-gray-200"
          >
            {name
              ?.split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </Avatar>
        );
      },
    },
    {
      Header: "Full Name",
      accessor: "name",
      Cell: ({ row }) => (
        <div className="flex items-center capitalize">
          <span>{row.original.name}</span>
        </div>
      ),
    },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Phone Number",
      accessor: "phoneNumber",
      Cell: ({ row }) => {
        const countryCode = row.original.countryCode;
        const phoneNumber = row.original.phoneNumber;
        return (
          <div className="text-center">
            {countryCode && phoneNumber ? `${countryCode} ${phoneNumber}` : "-"}
          </div>
        );
      },
    },
    {
      Header: "Booking Count",
      accessor: "bookingCount",
    },
    {
      Header: "Active/Inactive",
      accessor: "isBlocked",
      Cell: ({ row }) => {
        const isBlocked = row.original.isBlocked;
        const user = row.original;
        return (
          <Button
            size="sm"
            className={isBlocked ? "bg-red-500 " : "bg-green-500"}
            onClick={() => {
              setSelectedUser(user);
              setShowBlockModal(true);
            }}
            style={{ color: "white" }}
          >
            {isBlocked ? "Inactive" : "Active"}
          </Button>
        );
      },
    },
  ];

  return (
    <>
      <div className="md:flex items-center justify-between mb-4">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />
        <Select
          size="sm"
          placeholder="Select User"
          options={userTypeOptions}
          value={userTypeOptions.find((opt) => opt.value === selectedType)}
          onChange={handleUserTypeChange}
          className="w-40"
        />
      </div>

      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={columns}
          data={users}
          loading={loading}
          skeletonAvatarColumns={[1]}
          skeletonAvatarProps={{ width: 28, height: 28 }}
          pagingData={{
            pageIndex: page,
            pageSize: limit,
            total: totalCount,
          }}
          onPaginationChange={setPage}
          onSelectChange={setLimit}
        />
      </AdaptableCard>

      {showBlockModal && (
        <Dialog
          isOpen={showBlockModal}
          onClose={() => setShowBlockModal(false)}
          onConfirm={() => handleBlockUnblock(selectedUser)}
          title="Delete User"
          confirmButtonText="Yes"
          confirmButtonColor="red"
        >
          Are you sure you want to{" "}
          {selectedUser?.isBlocked ? "Active" : "Inactive"} this user?
        </Dialog>
      )}
    </>
  );
};

export default Properties;
