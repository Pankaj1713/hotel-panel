import React, { useEffect, useState } from "react";
import { Button, Dialog } from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { MODULE, newColumn } from "utils/hasPermission";
import { HiOutlinePlusCircle } from "react-icons/hi";

const Subscriptions = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, refresh]);

  const fetchSubscriptions = () => {
    setLoading(true);
    const params = { page: !!page ? page - 1 : 0, limit };

    getApi(APIS.SUBSCRIPTIONS, params)
      .then((res) => {
        setSubscriptions(res?.data?.subscriptions || []);
        setTotalCount(res?.data?.total || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const handleBlockUnblock = async (user, isDelete = false) => {
    console.log({ user });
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

  const columns = [
    {
      Header: "Title",
      accessor: "title",
    },
    {
      Header: "Monthly Price",
      accessor: "monthlyPrice",
      Cell: ({ value }) => `₹${value}`,
    },
    {
      Header: "Annual Price",
      accessor: "annualPrice",
      Cell: ({ value }) => `₹${value}`,
    },
    {
      Header: "Standard QR",
      accessor: "standardQRCode",
      Cell: ({ value }) => (value ? "Yes" : "No"),
    },
    {
      Header: "Digital Menu",
      accessor: "digitalMenu",
      Cell: ({ value }) => (value ? "Yes" : "No"),
    },
    {
      Header: "Custom Colors",
      accessor: "customColors",
      Cell: ({ value }) => (value ? "Yes" : "No"),
    },
    {
      Header: "Branded QR Code",
      accessor: "customBrandedQRCode",
      Cell: ({ value }) => (value ? "Yes" : "No"),
    },
    {
      Header: "POS Integration",
      accessor: "posIntegration",
      Cell: ({ value }) => (value ? "Yes" : "No"),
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
  ];

  return (
    <>
      <div className="md:flex items-center justify-between mb-4">
        <Button
          size="sm"
          variant="solid"
          // onClick={() => setDrawer(true)}
          icon={<HiOutlinePlusCircle />}
        >
          Add Customer
        </Button>
      </div>
      <AdaptableCard className="h-full" bodyClass="h-full">
        <DataTable
          columns={newColumn(columns, MODULE.CUSTOMERS)}
          data={subscriptions}
          loading={loading}
          skeletonAvatarColumns={[1]}
          skeletonAvatarProps={{ width: 28, height: 28 }}
          pagingData={{ pageIndex: page, pageSize: limit, total: totalCount }}
          onPaginationChange={setPage}
          onSelectChange={setLimit}
        />
      </AdaptableCard>

      {showDeleteModal && (
        <Dialog
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={() => handleBlockUnblock(selectedUser)}
          title="Delete Customer"
          confirmButtonText="Yes"
          confirmButtonColor="red"
        >
          Are you sure you want to delete this customer?
        </Dialog>
      )}
    </>
  );
};

export default Subscriptions;
