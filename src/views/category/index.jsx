import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dialog,
  Drawer,
  Notification,
  toast,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { HiOutlinePencil, HiOutlinePlusCircle } from "react-icons/hi";
import AddCategory from "./addEdit";
import { uploadToS3 } from "utils/uploadToS3";
import TableSearchBar from "components/ui/TableSearchBar";

const Category = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [refresh, setRefresh] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [editCategoryDrawer, setEditCategoryDrawer] = useState(false);
  const [drawerWidth, setDrawerWidth] = useState(350);

  useEffect(() => {
    const updateWidth = () => {
      const isDesktop = window.innerWidth >= 768;
      setDrawerWidth(isDesktop ? 500 : drawerWidth);
    };

    updateWidth(); // initial check
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, refresh, search]);

  const fetchSubscriptions = () => {
    setLoading(true);
    const params = { page: !!page ? page - 1 : 0, limit, search };

    getApi(APIS.CATEGORY, params)
      .then((res) => {
        setSubscriptions(res?.data || []);
        setTotalCount(res?.totalRecords || 0);
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  const handleEdit = async (values, { resetForm, setSubmitting }) => {
    try {
      setSubmitting(true);

      let logoUrl = "";

      if (values.logo && typeof values.logo !== "string") {
        const data = await uploadToS3(values.logo);
        logoUrl = data.fileUrl;
      } else {
        logoUrl = values.logo;
      }

      const params = {
        name: values.name,
        logo: logoUrl,
      };

      const url = `${APIS.EDIT_CATEGORY}?_id=${editCategory._id}`;
      await putApi(url, params);

      toast.push(<Notification type="success">Category updated!</Notification>);
      setRefresh((prev) => !prev);
      closeDrawer();
      resetForm();
    } catch (err) {
      console.error("Update failed", err);
      toast.error("Failed to update category!");
    } finally {
      setSubmitting(false);
    }
  };

  const closeDrawer = () => {
    setDrawer(false);
    setEditCategoryDrawer(false);
  };
  const openEditDrawer = (subscription) => {
    setEditCategory(subscription);
    setEditCategoryDrawer(true);
  };

  const columns = [
    {
      Header: "Edit Category",
      accessor: "category",
      Cell: ({ row }) => {
        const isBlocked = row.original.isActive;
        const user = row.original;
        return (
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => openEditDrawer(row.original)}
              icon={<HiOutlinePencil />}
            >
              Edit
            </Button>
          </div>
        );
      },
    },
    {
      Header: "Logo",
      accessor: "logo",
      Cell: ({ row }) => (
        <div className="flex items-center">
          <Avatar src={row.original.logo} shape="circle" />
        </div>
      ),
    },
    {
      Header: "Category Name",
      accessor: "name",
      Cell: ({ value }) => `${value}`,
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
        <Button
          size="sm"
          variant="solid"
          onClick={() => setDrawer(true)}
          icon={<HiOutlinePlusCircle />}
        >
          Add Category
        </Button>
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

      <Drawer
        isOpen={drawer}
        onClose={closeDrawer}
        title="Add Category"
        width={drawerWidth}
        placement="right"
      >
        <AddCategory
          onClose={closeDrawer}
          onSuccess={() => setRefresh((prev) => !prev)}
        />
      </Drawer>

      <Drawer
        isOpen={editCategoryDrawer}
        onClose={closeDrawer}
        title="Edit Category"
        width={drawerWidth}
        placement="right"
      >
        <AddCategory
          onClose={closeDrawer}
          onSuccess={() => setRefresh((prev) => !prev)}
          initialData={editCategory}
          handleEdit={handleEdit}
          edit={true}
        />
      </Drawer>
    </>
  );
};

export default Category;
