import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Avatar,
  Button,
  Checkbox,
  Dialog,
  FormContainer,
  FormItem,
  Input,
  Notification,
  Select,
  toast,
} from "components/ui";
import { AdaptableCard, DataTable } from "components/shared";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { HiOutlinePencil } from "react-icons/hi";
import TableSearchBar from "components/ui/TableSearchBar";
import {
  statusOptions,
  statusOrderOptions,
} from "views/account/KycForm/constants";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";
import Hls from "hls.js";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";

const RatingSchema = Yup.object().shape({
  rating: Yup.number()
    .required("Rating is required")
    .min(1, "Min rating is 1")
    .max(10, "Max rating is 10"),
});

const Movies = () => {
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(statusOptions[0].value);
  const [orderOptions, setOrderOptions] = useState(statusOrderOptions[0].value);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [nextStatus, setNextStatus] = useState("");
  const [videoSrc, setVideoSrc] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false);
  const [ratingMovie, setRatingMovie] = useState(null);

  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    let hls;

    if (videoSrc && videoRef.current) {
      const video = videoRef.current;

      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = videoSrc;
      } else if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(videoSrc);
        hls.attachMedia(video);

        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error("HLS.js error:", data);
        });
      } else {
        console.error("HLS not supported in this browser.");
      }

      video.play().catch((err) => console.error("Video play error:", err));
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [videoSrc]);

  useEffect(() => {
    const handleFullScreenChange = () => {
      const isFullScreen =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement;

      if (!isFullScreen) {
        setVideoSrc(null);
      }
    };

    document.addEventListener("fullscreenchange", handleFullScreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullScreenChange);
    document.addEventListener("mozfullscreenchange", handleFullScreenChange);
    document.addEventListener("MSFullscreenChange", handleFullScreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullScreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullScreenChange
      );
      document.removeEventListener(
        "mozfullscreenchange",
        handleFullScreenChange
      );
      document.removeEventListener(
        "MSFullscreenChange",
        handleFullScreenChange
      );
    };
  }, []);

  const handlePlayFullScreen = (src) => {
    setVideoSrc(src);

    setTimeout(() => {
      if (videoRef.current) {
        const videoElement = videoRef.current;
        if (videoElement.requestFullscreen) {
          videoElement.requestFullscreen();
        } else if (videoElement.webkitRequestFullscreen) {
          videoElement.webkitRequestFullscreen();
        } else if (videoElement.mozRequestFullScreen) {
          videoElement.mozRequestFullScreen();
        } else if (videoElement.msRequestFullscreen) {
          videoElement.msRequestFullscreen();
        }

        videoElement.play().catch((e) => {
          console.error("Video play error:", e);
        });
      }
    }, 100);
  };

  useEffect(() => {
    fetchSubscriptions();
  }, [page, limit, search, status, refresh, orderOptions]);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const params = { page: !!page ? page - 1 : 0, limit };

      if (status && status !== "all") {
        params.status = status;
      } else {
        params.status = "";
      }

      if (search) params.search = search;
      if (orderOptions) params.sort = orderOptions;

      const res = await getApi(APIS.UPLOADS, params);
      setSubscriptions(res?.data || []);
      setTotalCount(res?.totalRecords || 0);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (movieId, newStatus) => {
    setModalLoading(true);
    const payload = { _id: movieId, status: newStatus };
    try {
      await putApi(`${APIS.UPLOAD_STATUS}`, payload);
      setIsModalOpen(false);
      await fetchSubscriptions();
    } catch (error) {
      console.error("Status update error:", error);
    } finally {
      setModalLoading(false);
    }
  };

  const handleBlockUnblock = async (user, isDelete = false) => {
    try {
      const params = `${APIS.BLOCK_MOVIE}/${user._id}`;
      const res = await putApi(params);
      if (res) {
        toast.push(<Notification type="success">{res?.message}</Notification>);
        setShowBlockModal(false);
        setRefresh((prev) => !prev);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleImageClick = (imgUrl) => {
    setCurrentImage(imgUrl);
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setCurrentImage("");
  };

  const handleAddRating = async (values, { setSubmitting }) => {
    try {
      const payload = {
        uploadId: ratingMovie._id,
        rating: values.rating.toString(),
      };
      await putApi(APIS.SET_RATING, payload);
      toast.push(
        <Notification type="success">Rating added successfully!</Notification>
      );
      setRatingDialogOpen(false);
      setRefresh((prev) => !prev);
    } catch (error) {
      console.error("Rating update error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const columns = useMemo(() => {
    let data = [
      {
        Header: "Film Name",
        accessor: "project.title",
        Cell: ({ value }) => `${value || "N/A"}`,
      },
      {
        Header: "Banner",
        accessor: "banner.url",
        Cell: ({ row }) => {
          const imgUrl = row.original.banner?.url;
          return (
            <div
              className="flex items-center cursor-pointer"
              onClick={() => handleImageClick(imgUrl)}
            >
              <Avatar src={imgUrl} shape="circle" />
            </div>
          );
        },
      },
      {
        Header: "Poster",
        accessor: "poster.url",
        Cell: ({ row }) => {
          const imgUrl = row.original.poster?.url;
          return (
            <div
              className="flex items-center cursor-pointer"
              onClick={() => handleImageClick(imgUrl)}
            >
              <Avatar src={imgUrl} shape="circle" />
            </div>
          );
        },
      },

      {
        Header: "Film Color",
        accessor: "filmColor",
        Cell: ({ row }) => {
          const filmColor = row?.original?.project?.filmColor ?? "N/A";
          return <div>{filmColor}</div>;
        },
      },

      {
        Header: "Play Movie",
        id: "playMovie",
        Cell: ({ row }) => {
          const movieUrl = row.original?.file?.url;
          if (!movieUrl) return "N/A";

          return (
            <Button
              size="sm"
              variant="solid"
              onClick={() => handlePlayFullScreen(movieUrl)}
            >
              Play Movie
            </Button>
          );
        },
      },
      {
        Header: "Play Behind the scene",
        id: "playbehindTheScene",
        Cell: ({ row }) => {
          const behindTheScene = row.original?.behindTheScene;

          // Check if it's an array with at least one item
          if (!Array.isArray(behindTheScene) || behindTheScene.length === 0) {
            return "N/A";
          }

          const movieUrl = behindTheScene[0]?.url;
          if (!movieUrl) return "N/A";

          return (
            <Button
              size="sm"
              variant="solid"
              onClick={() => handlePlayFullScreen(movieUrl)}
            >
              Play BTS
            </Button>
          );
        },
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
        Header: "Tracking Number",
        accessor: "project.trackingNumber",
        Cell: ({ row }) => {
          const trackingNumber = row.original.trackingNumber || "N/A";
          return <div>{trackingNumber}</div>;
        },
      },
      {
        Header: "Rating",
        accessor: "rating",
        Cell: ({ row }) => {
          const rating = row.original.project.rating ?? "N/A";
          return <div>{rating}</div>;
        },
      },
      {
        Header: "Genres",
        accessor: "genres",
        Cell: ({ row }) => {
          const genres = row.original?.project?.genres;

          return (
            <div className="capitalize">
              {Array.isArray(genres) && genres.length > 0
                ? genres.map((genre) => genre.name).join(", ")
                : "N/A"}
            </div>
          );
        },
      },
      {
        Header: "Flags",
        accessor: "flags",
        Cell: ({ row }) => {
          const flags = row?.original?.project?.flag ?? [];
          return <div>{flags.length > 0 ? flags.join(", ") : "N/A"}</div>;
        },
      },
      {
        Header: "Add to banner",
        accessor: "isBanner",
        id: "bannerColumn",
        Cell: ({ row }) => {
          const user = row.original;

          if (user.status !== "approved") return null;
          const handleCheckboxChange = async (checked) => {
            try {
              const urlWithQuery = `${
                APIS.UPDATE_UPLOADS
              }?_id=${encodeURIComponent(user._id)}`;

              // Send only isBanner in the request body
              const res = await putApi(urlWithQuery, {
                isBanner: checked,
              });

              if (res) {
                toast.push(
                  <Notification type="success">
                    Added successfully!
                  </Notification>
                );

                fetchSubscriptions();
              }
            } catch (error) {
              console.error(error);
            }
          };

          return (
            <label>
              <Checkbox
                name="isBanner"
                checked={!!user.isBanner}
                onChange={handleCheckboxChange}
              >
                Banner
              </Checkbox>
            </label>
          );
        },
      },
      {
        Header: "Add to sponsored",
        accessor: "sponsored",
        id: "sponsoredColumn",
        Cell: ({ row }) => {
          const user = row.original;
          const handleCheckboxChange = async (checked) => {
            try {
              const urlWithQuery = `${
                APIS.UPDATE_UPLOADS
              }?_id=${encodeURIComponent(user._id)}`;

              // Send only sponsored in the request body
              const res = await putApi(urlWithQuery, {
                sponsored: checked,
              });

              if (res) {
                toast.push(
                  <Notification type="success">
                    Added successfully!
                  </Notification>
                );
                fetchSubscriptions();
              }
            } catch (error) {
              console.error(error);
            }
          };

          return (
            <label>
              <Checkbox
                name="sponsored"
                checked={!!user.sponsored}
                onChange={handleCheckboxChange}
              >
                Sponsored
              </Checkbox>
            </label>
          );
        },
      },
      {
        Header: "Active/Inactive",
        accessor: "isActive",
        Cell: ({ row }) => {
          const isActive = row.original.isActive;
          const user = row.original;
          return (
            <Button
              size="sm"
              className={isActive ? "bg-green-500 " : "bg-red-500"}
              onClick={() => {
                setSelectedUser(user);
                setShowBlockModal(true);
              }}
              style={{ color: "white" }}
            >
              {isActive ? "Active" : "Inactive"}
            </Button>
          );
        },
      },
      {
        Header: "Actions",
        id: "statusActions",
        Cell: ({ row }) => {
          const currentStatus = row.original.status;
          const openModal = (statusType) => {
            setSelectedMovie(row.original);
            setNextStatus(statusType);
            setIsModalOpen(true);
          };
          return (
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="solid"
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => openModal("approved")}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="solid"
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => openModal("rejected")}
              >
                Reject
              </Button>
            </div>
          );
        },
      },
      {
        Header: "Judging Status",
        accessor: "status",
        id: "judgingStatusColumn",
        Cell: ({ row }) => {
          const user = row.original;
          const status = user.status;

          let label = status;
          let colorClass = "bg-gray-500";

          if (status === "approved") {
            label = "Selected";
            colorClass = "bg-green-500";
          } else if (status === "rejected") {
            label = "Not Selected";
            colorClass = "bg-red-500";
          }

          return (
            <Button size="sm" className={colorClass} style={{ color: "white" }}>
              {label}
            </Button>
          );
        },
      },

      {
        Header: "Add Rating",
        id: "addRating",
        Cell: ({ row }) => {
          return (
            <Button
              size="sm"
              variant="solid"
              onClick={() => {
                setRatingMovie(row.original);
                setRatingDialogOpen(true);
              }}
            >
              Add Rating
            </Button>
          );
        },
      },

      {
        Header: "Edit Movie",
        accessor: "editMovie",
        Cell: ({ row }) => {
          const user = row.original;
          return (
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigate(`/app/film/${user._id}`)}
                icon={<HiOutlinePencil />}
              >
                Edit
              </Button>
            </div>
          );
        },
      },
    ];

    if (status !== "pending") {
      data = data.filter((item) => item.id !== "statusActions");
    }

    if (status !== "approved") {
      data = data.filter(
        (item) => item.id !== "bannerColumn" && item.id !== "sponsoredColumn"
      );
    }

    return data;
  }, [status]);

  return (
    <>
      <div className="flex flex-col md:flex-row  md:justify-between gap-3 md:gap-4 mb-4">
        <TableSearchBar
          onChange={(query) => {
            setSearch(query);
            setPage(0);
          }}
        />

        <div className="flex gap-2">
          <div className="mt-2 md:mt-0">
            <Select
              options={statusOrderOptions}
              placeholder="Select Order"
              value={
                statusOrderOptions
                  ? statusOrderOptions.find((opt) => opt.value === orderOptions)
                  : null
              }
              onChange={(option) => {
                setOrderOptions(option ? option.value : "");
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
            <Select
              options={statusOptions}
              placeholder="Select Status"
              value={
                status
                  ? statusOptions.find((opt) => opt.value === status)
                  : null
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

      {isModalOpen && selectedMovie && (
        <Modal
          isOpen={isModalOpen}
          onRequestClose={() => setIsModalOpen(false)}
          contentLabel="Confirm Status Change"
          className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto mt-40 outline-none"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        >
          <h2 className="text-xl font-semibold mb-4">
            Confirm {nextStatus === "approved" ? "Approval" : "Rejection"}
          </h2>
          <p className="mb-6">
            Are you sure you want to <strong>{nextStatus}</strong> the movie{" "}
            <strong>{selectedMovie?.project?.title || "Untitled"}</strong>?
          </p>
          <div className="flex justify-end gap-4">
            <Button
              variant="solid"
              className={`${
                nextStatus === "approved"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-600 hover:bg-red-700"
              } text-white`}
              onClick={() => {
                handleStatusChange(selectedMovie._id, nextStatus);
              }}
            >
              {modalLoading ? "Confirming..." : "Confirm"}
            </Button>
            <Button variant="plain" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </Modal>
      )}

      {videoSrc && (
        <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            controls
            autoPlay
            className="w-full h-full object-contain"
          />
          <button
            className="absolute top-4 right-4 text-white bg-black bg-opacity-60 rounded-full p-2"
            onClick={() => {
              if (document.fullscreenElement) {
                document.exitFullscreen();
              }
              setVideoSrc(null);
            }}
          >
            ✕
          </button>
        </div>
      )}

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
          {selectedUser?.isActive ? "Inactive" : "Active"} this movie?
        </Dialog>
      )}

      <Dialog
        isOpen={dialogOpen}
        onClose={handleDialogClose}
        width="400px"
        height="400px"
      >
        <div className="w-full h-full flex items-center justify-center overflow-hidden">
          <img
            src={currentImage}
            alt="Preview"
            className="object-contain rounded-lg shadow-lg"
          />
        </div>
      </Dialog>

      <Dialog
        isOpen={ratingDialogOpen}
        onClose={() => setRatingDialogOpen(false)}
        title={`Add Rating for ${ratingMovie?.project?.title || "Movie"}`}
      >
        <Formik
          initialValues={{
            rating: ratingMovie?.project?.rating || "",
          }}
          validationSchema={RatingSchema}
          onSubmit={handleAddRating}
          enableReinitialize
        >
          {({ errors, touched, isSubmitting }) => (
            <Form>
              <FormContainer>
                <FormItem
                  label="Rating out of 10"
                  invalid={errors.rating && touched.rating}
                  errorMessage={errors.rating}
                >
                  <Field
                    type="number"
                    name="rating"
                    placeholder="Enter rating (1-10)"
                    component={Input}
                  />
                </FormItem>
              </FormContainer>
              <div className="flex justify-end gap-2 mt-6">
                <Button
                  variant="default"
                  onClick={() => setRatingDialogOpen(false)}
                  type="button"
                >
                  Cancel
                </Button>
                <Button variant="solid" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : "Save"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Dialog>
    </>
  );
};

export default Movies;
