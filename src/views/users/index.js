import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Badge, Button, Dialog } from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import TableSearchBar from "components/ui/TableSearchBar";
import StatusDialogBox from "components/custom/status";
import { HiOutlinePlusCircle, HiTrash, HiEye } from "react-icons/hi";
import useThemeClass from "utils/hooks/useThemeClass";
import { getApi, putApi } from "services/CommonService";
import { APIS, BLOCK_STATUS_ENUMS } from "constants/api.constant";
import hasPermisson, { ACCESS, MODULE, newColumn } from "utils/hasPermission";

const statusColor = {
  false: "bg-red-500",
  true: "bg-emerald-500",
};

const Restaurant = () => {
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const navigate = useNavigate();
  const { textTheme } = useThemeClass();

  useEffect(() => {
    fetchCustomers();
  }, [search, page, limit, refresh]);

  const fetchCustomers = () => {
    setLoading(true);
    const params = { page: !!page ? page - 1 : 0, limit };

    if (search) {
      params.search = search;
    }

    getApi(APIS.RESTAURANTS_LIST, params)
      .then((res) => {
        setCustomers(res?.data || []);
        setTotalCount(res?.totalPages || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const handleBlockUnblock = async (user, isDelete = false) => {
    try {
      await putApi(APIS.BLOCK, {
        userId: user._id,
      });
      setShowDeleteModal(false);
      setRefresh((prev) => !prev);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  console.log({ showDeleteModal });

  const columns = [
    {
      Header: "Image",
      accessor: "image",
      Cell: ({ row }) => (
        <div className="flex items-center">
          <Avatar src={row.original.image} shape="circle" />
        </div>
      ),
    },
    {
      Header: "Name",
      accessor: "name",
    },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Verified User",
      accessor: "verify",
      Cell: ({ row }) => (
        <div className="flex items-center">
          <Badge className={statusColor[row.original.verify]} />
          <span className="ml-2 capitalize">
            {row.original.verify ? "Yes" : "No"}
          </span>
        </div>
      ),
    },
    {
      Header: "Block/Unblock",
      accessor: "isBlocked",
      Cell: ({ row }) => {
        const isBlocked = row.original.isBlocked;
        const user = row.original;
        return (
          <Button
            size="sm"
            className={isBlocked ? "bg-green-500" : "bg-red-500"}
            onClick={() => {
              setSelectedUser(user);
              setShowDeleteModal(true);
            }}
          >
            {isBlocked ? "Unblock" : "Block"}
          </Button>
        );
      },
    },
    {
      Header: "More Actions",
      id: "icons",
      accessor: (row) => row,
      Cell: ({ row }) => {
        const user = row.original;
        return (
          <div className="flex items-center gap-2">
            <Button size="sm" variant="link">
              <HiTrash size={20} />
            </Button>
            <Button
              size="sm"
              variant="link"
              onClick={() =>
                navigate("/app/restaurant-details", { state: { user } })
              }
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
      <div className="md:flex items-center justify-between mb-4">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />
      </div>

      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={columns}
          data={customers}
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

      {showDeleteModal && (
        <Dialog
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={() => handleBlockUnblock(selectedUser)}
          title="Delete User"
          confirmButtonText="Yes"
          confirmButtonColor="red"
        >
          Are you sure you want to delete this customer?
        </Dialog>
      )}
    </>
  );
};

export default Restaurant;
