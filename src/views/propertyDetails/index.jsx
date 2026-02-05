import React, { useEffect, useState } from "react";
import { Avatar, Tag, Spinner, Notification, toast } from "components/ui";
import { AdaptableCard } from "components/shared";
import { getApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { useParams } from "react-router-dom";
import {
  HiOutlineMapPin,
  HiOutlineHome,
  HiOutlineUserGroup,
  HiOutlineShieldCheck,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";

const PropertyDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [property, setProperty] = useState(null);

  useEffect(() => {
    if (id) fetchPropertyDetails();
  }, [id]);

  const fetchPropertyDetails = () => {
    setLoading(true);
    getApi(APIS.PROPERTY_DETAILS, { propertyId: id })
      .then((res) => {
        setProperty(res?.data || res || null);
      })
      .catch(() => {
        toast.push(
          <Notification type="danger">
            Error loading property details
          </Notification>
        );
        setProperty(null);
      })
      .finally(() => setLoading(false));
  };

  /* ---------------- LOADING ---------------- */
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64 gap-4">
        <Spinner size="40px" />
        <p className="text-gray-500 animate-pulse">
          Loading property details...
        </p>
      </div>
    );
  }

  /* ---------------- NO DATA ---------------- */
  if (!property) {
    return (
      <div className="text-center mt-10 text-gray-500">Property not found.</div>
    );
  }

  /* ---------------- SAFE DATA ---------------- */
  const {
    title = "",
    adminStatus = "",
    serialId = "",
    description = "",
    basePrice = 0,
    cleaningFee = 0,
    placeType = "",
    placeCategory = "",
    guestCapacity = 0,
    bedrooms = 0,
    beds = 0,
    bathrooms = 0,
    instantBooking = false,
    isAllowPets = false,
    isSmoking = false,
    isSecurityCamera = false,
    isDangerousAnimal = false,
    photos = [],
    amenities = {},
    address = {},
    checkInTime = {},
    user = {},
  } = property;

  const standoutAmenities = amenities?.standoutAmenities || [];
  const guestFavorites = amenities?.guestFavorites || [];

  return (
    <div>
      {/* Header section with Title and Status */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-extrabold text-gray-900">
              {title || "Untitled Property"}
            </h1>
            {adminStatus && (
              <Tag
                className={
                  adminStatus === "Accepted"
                    ? "bg-emerald-100 text-emerald-700 border-none"
                    : "bg-amber-100 text-amber-700 border-none"
                }
              >
                {adminStatus}
              </Tag>
            )}
          </div>
          <p className="flex items-center gap-1 text-gray-500 text-lg">
            <HiOutlineMapPin className="text-indigo-600" />
            {address?.city || "City"}, {address?.state || "State"},{" "}
            {address?.country || "Country"}
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Serial ID
          </span>
          <p className="text-lg font-mono text-indigo-600 font-bold">
            {serialId || "--"}
          </p>
        </div>
      </div>

      {/* Image Gallery */}
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 mb-8">
          {photos.length > 0 ? (
            photos.map((photo, index) => (
              <div
                key={index}
                className="hidden md:block overflow-hidden rounded-md h-[180px] sm:h-[200px] lg:h-[220px] xl:h-[240px] 2xl:h-[260px]"
              >
                <img
                  src={photo?.url}
                  alt={`View ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-gray-400 text-sm">
              No photos available
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <AdaptableCard bodyClass="p-0">
            <div className="flex items-center justify-between border-b p-6">
              <div className="flex items-center gap-4">
                <Avatar
                  size={56}
                  src={user?.image}
                  className="ring-2 ring-indigo-100"
                >
                  {user?.name?.charAt(0) || "U"}
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {user?.name || "Unknown Host"}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium italic">
                    Property Host
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Host Email</p>
                <p className="text-sm font-medium">{user?.email || "N/A"}</p>
              </div>
            </div>

            <div className="p-6">
              <h4 className="text-lg font-bold mb-4">
                About this {placeCategory || "property"}
              </h4>
              <p className="text-gray-600 leading-relaxed mb-8">
                {description || "No description available."}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t pt-8">
                <Info
                  label="Guests"
                  value={guestCapacity}
                  icon={<HiOutlineUserGroup />}
                />
                <Info
                  label="Bedrooms"
                  value={bedrooms}
                  icon={<HiOutlineHome />}
                />
                <Info label="Beds" value={beds} />
                <Info label="Baths" value={bathrooms} />
              </div>
            </div>
          </AdaptableCard>

          {/* Amenities */}
          <AdaptableCard bodyClass="p-6">
            <h4 className="text-lg font-bold mb-6">Amenities Highlights</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[...standoutAmenities, ...guestFavorites].length > 0 ? (
                [...standoutAmenities, ...guestFavorites].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl capitalize text-sm font-medium text-gray-700"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-900" />
                    {item}
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-sm col-span-full">
                  No amenities available
                </p>
              )}
            </div>
          </AdaptableCard>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <AdaptableCard bodyClass="p-6 bg-blue-900 text-white rounded-2xl shadow-xl">
            <div className="flex justify-between items-end mb-6">
              <div>
                <span className="text-4xl font-extrabold">${basePrice}</span>
                <span className="opacity-80"> / night</span>
              </div>
              <HiOutlineCurrencyDollar className="text-4xl opacity-20" />
            </div>

            <div className="space-y-4 border-t border-indigo-500/50 pt-6">
              <Row label="Cleaning Fee" value={`$${cleaningFee}`} />
              <Row
                label="Place Type"
                value={placeType ? placeType.replace("-", " ") : "N/A"}
              />
              <Row
                label="Check-in"
                value={
                  checkInTime?.fromTime
                    ? `${checkInTime.fromTime} - ${checkInTime.toTime}`
                    : "N/A"
                }
              />
            </div>
          </AdaptableCard>

          <AdaptableCard bodyClass="p-6 border-2 border-gray-100">
            <h4 className="flex items-center gap-2 font-bold mb-4 text-gray-900">
              <HiOutlineShieldCheck className="text-indigo-600 text-xl" />
              Safety & Requirements
            </h4>
            <ul className="space-y-4">
              <RuleItem label="Pets Allowed" value={isAllowPets} />
              <RuleItem label="Smoking Allowed" value={isSmoking} />
              <RuleItem label="Security Cameras" value={isSecurityCamera} />
              <RuleItem label="Dangerous Animals" value={isDangerousAnimal} />
              <RuleItem label="Instant Booking" value={instantBooking} />
            </ul>
          </AdaptableCard>
        </div>
      </div>
    </div>
  );
};

/* ---------------- HELPERS ---------------- */

const Info = ({ label, value, icon }) => (
  <div className="flex flex-col">
    <span className="text-gray-400 text-xs font-bold uppercase mb-1">
      {label}
    </span>
    <div className="flex items-center gap-2 font-semibold">
      {icon} {value}
    </div>
  </div>
);

const Row = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="opacity-80">{label}</span>
    <span className="font-bold">{value}</span>
  </div>
);

const RuleItem = ({ label, value }) => (
  <li className="flex justify-between items-center text-sm">
    <span className="text-gray-500 font-medium">{label}</span>
    <Tag
      className={
        value
          ? "bg-green-50 text-green-600 border-none"
          : "bg-gray-100 text-gray-400 border-none"
      }
    >
      {value ? "Yes" : "No"}
    </Tag>
  </li>
);

export default PropertyDetails;
