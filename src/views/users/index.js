import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Dialog,
  Notification,
  Select,
  toast,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import TableSearchBar from "components/ui/TableSearchBar";
import { HiEye, HiTrash } from "react-icons/hi";
import { deleteApi, getApi, postApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { IoIosNotificationsOutline } from "react-icons/io";
import NotificationModal from "./notificationModal";

const userTypeOptions = [
  { value: "user", label: "User" },
  { value: "host", label: "Host" },
];

const Users = () => {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [notificationModal, setNotificationModal] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedType, setSelectedType] = useState(userTypeOptions[0].value);
  const navigate = useNavigate();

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

  // const handleDelete = async (user, isDelete = false) => {
  //   const params = `${APIS.DELETE_USER}/?_id=${user._id}`;
  //   try {
  //     await deleteApi(params);
  //     setShowDeleteModal(false);
  //     setRefresh((prev) => !prev);
  //   } catch (error) {
  //     console.error("Error:", error);
  //   }
  // };

  // const handleSendNotification = async (data) => {
  //   try {
  //     const endpoint =
  //       data.type === "email"
  //         ? APIS.EMAIL_NOTIFICATION
  //         : APIS.SEND_NOTIFICATION;

  //     const { type, ...payload } = data;

  //     const requestPayload = {
  //       ...payload,
  //       userIds: selectedUsers, // <-- key part
  //     };

  //     await postApi(endpoint, requestPayload);

  //     toast.push(
  //       <Notification type="success">
  //         Notification sent successfully
  //       </Notification>
  //     );

  //     setNotificationModal(false);
  //     setRefresh((prev) => !prev);
  //     setSelectedUsers([]);
  //   } catch (error) {
  //     console.error("Notification send error:", error);
  //   }
  // };

  const handleCheckboxChange = (checked, userId) => {
    setSelectedUsers((prev) =>
      checked ? [...prev, userId] : prev.filter((id) => id !== userId)
    );
  };
  const handleUserTypeChange = (option) => {
    if (option) {
      setSelectedType(option.value);
    }
  };

  const columns = [
    // {
    //   Header: () => {
    //     const allChecked =
    //       users.length > 0 &&
    //       users.every((user) => selectedUsers.includes(user._id));
    //     const partiallyChecked =
    //       users.some((user) => selectedUsers.includes(user._id)) && !allChecked;

    //     return (
    //       <div className="flex items-center gap-2">
    //         <Checkbox
    //           checked={allChecked}
    //           indeterminate={partiallyChecked}
    //           onChange={(val) => {
    //             if (val) {
    //               const allIds = users.map((user) => user._id);
    //               setSelectedUsers(allIds);
    //             } else {
    //               setSelectedUsers([]);
    //             }
    //           }}
    //         />
    //         <span className="text-sm font-medium">Send Notification</span>
    //       </div>
    //     );
    //   },
    //   accessor: "sendNotification",
    //   Cell: ({ row }) => {
    //     const user = row.original;
    //     const isChecked = selectedUsers.includes(user._id);

    //     return (
    //       <Checkbox
    //         checked={isChecked}
    //         onChange={(val) => handleCheckboxChange(val, user._id)}
    //       />
    //     );
    //   },
    // },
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
      Header: "Status",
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
    // {
    //   Header: "More Actions",
    //   id: "icons",
    //   accessor: (row) => row,
    //   Cell: ({ row }) => {
    //     const user = row.original;
    //     return (
    //       <div className="flex items-center gap-2">
    //         <Button size="sm" variant="link">
    //           <HiTrash
    //             size={20}
    //             onClick={() => {
    //               setSelectedUser(user);
    //               setShowDeleteModal(true);
    //             }}
    //           />
    //         </Button>
    //       </div>
    //     );
    //   },
    // },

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
              onClick={() => navigate(`/app/users/${user._id}`)}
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
      <div className="md:flex justify-between mb-4">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />
        {/* <Button
          variant="solid"
          size="sm"
          onClick={() => setNotificationModal(true)}
          icon={<IoIosNotificationsOutline />}
        >
          Send Notification
        </Button> */}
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

      {/* {showDeleteModal && (
        <Dialog
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={() => handleDelete(selectedUser)}
          title="Delete User"
          confirmButtonText="Yes"
          confirmButtonColor="red"
        >
          Are you sure you want to delete this user?
        </Dialog>
      )} */}

      {/* {notificationModal && (
        <NotificationModal
          isOpen={notificationModal}
          onClose={() => setNotificationModal(false)}
          handleNotification={handleSendNotification}
        />
      )} */}
    </>
  );
};

export default Users;
