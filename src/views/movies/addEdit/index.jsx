import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { AdaptableCard, StickyFooter } from "components/shared";
import { Button, FormContainer, Notification, toast } from "components/ui";
import { AiOutlineSave } from "react-icons/ai";
import { getApi, putApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { countryOptions } from "./countryOptions";
import {
  FILM_COLOR_OPTIONS,
  FLAG_OPTIONS,
  GENDER_OPTIONS,
  languageOptions,
  projectTypeOptions,
} from "utils/utils";
import BasicFields from "./basicFields";
import CreditsFields from "./CreditsFields";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthdate: "",
  gender: "",
  homeAddress: "",
  projectTitle: "",
  synopsis: "",
  movieFile: null,
  thumbnail: null,
  trailer: null,
  behindScene: null,
  poster: null,
  banner: null,
  galleryImages: [],
  projectWebsite: "",
  twitter: "",
  facebook: "",
  instagram: "",
  duration: "",
  countryOfOrigin: "",
  lyrics: "",
  language: "",
  // trailerUrl: "",
  countryOfFilming: "",
  projectType: "",
  genres: "",
  completionDate: "",
  studentProject: false,
  nameOfSchool: "",
  coverLetter: "",
  productionBudget: "",
  shootingFormat: "",
  aspectRatio: "",
  filmColor: "",
  camera: "",
  lens: "",
  focalLength: "",
  shutterSpeed: "",
  aperture: "",
  isoFilm: "",
  firstTimeFilmMaker: false,
  screeningsAwards: "",
  distributorInformation: "",
  submitterStatement: "",
  // submitterBiography: "",
  subtitles: [],
  flag: "",
  // rating: "",
};

const getFileNameFromUrl = (url) => {
  return url?.split("/").pop() || "";
};

const creditArrayValidation = Yup.array().of(
  Yup.object().shape({
    firstName: Yup.string().trim().required("First name is required"),
    lastName: Yup.string().trim().required("Last name is required"),
  })
);

const validationSchema = Yup.object({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  phone: Yup.string().required("Required"),
  birthdate: Yup.string().required("Required"),
  homeAddress: Yup.string().required("Required"),
  // flag: Yup.array()
  //   .min(1, "At least one flag is required")
  //   .required("Required"),

  // rating: Yup.number().required("Required"),
  projectTitle: Yup.string().required("Required"),
  synopsis: Yup.string().required("Required"),
  countryOfOrigin: Yup.mixed().required("Required"),
  directors: creditArrayValidation.min(1, "At least one director is required"),
  writers: creditArrayValidation.min(1, "At least one writer is required"),
  producers: creditArrayValidation.min(1, "At least one producer is required"),
  keyCast: creditArrayValidation.min(
    1,
    "At least one key cast member is required"
  ),
  otherCredits: creditArrayValidation,
  rawCredits: creditArrayValidation,
});

const AddEditMovie = () => {
  const [categories, setCategories] = useState([]);
  const [movieData, setMovieData] = useState(initialValues);
  const { id } = useParams();
  const navigate = useNavigate();

  const genreOptions = categories.map(({ _id, name }) => ({
    value: _id,
    label: name,
  }));

  const fetchCategories = useCallback(async () => {
    try {
      const res = await getApi(`${APIS.CATEGORY}?limit=25`);
      setCategories(res?.data || []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  }, []);

  const fetchMovieDetails = useCallback(async () => {
    try {
      const res = await getApi(`${APIS.GET_MOVIE}?_id=${id}`);
      const data = res?.data;
      if (!data) return;

      const { submitter = {}, project = {} } = data;

      function parseName(fullName = "") {
        if (typeof fullName !== "string")
          return { firstName: "", lastName: "" };
        if (fullName.includes(" ")) {
          const [firstName, ...rest] = fullName.trim().split(" ");
          return { firstName, lastName: rest.join(" ") };
        }
        const match = fullName.match(/^([A-Z][a-z]+)([A-Z].*)$/);
        if (match) {
          return { firstName: match[1], lastName: match[2] };
        }
        return { firstName: fullName, lastName: "" };
      }

      const normalizeCredits = (arr) => {
        return (arr || []).map((item) => {
          if (typeof item === "object" && item.name) {
            return parseName(item.name);
          }
          return parseName(item);
        });
      };

      const updateGenres = data.project.genres.map((genre) => {
        return {
          value: genre._id,
          label: genre.name,
        };
      });

      const updateFlags = Array.isArray(project.flag)
        ? FLAG_OPTIONS.filter((opt) => project.flag.includes(opt.value))
        : [];

      setMovieData({
        ...data,
        firstName: submitter.firstName || "",
        lastName: submitter.lastName || "",
        email: submitter.email || "",
        phone: submitter.number?.startsWith("+")
          ? submitter.number
          : `+${submitter.number || ""}`,
        birthdate: submitter.dob || "",
        gender: submitter.gender || "",
        homeAddress: submitter.address || "",
        projectTitle: project.title || "",
        projectTitleOriginal: project.orgTitle || "",
        synopsis: project.synopsis || "",
        movieFile: data.file?.url || null,
        thumbnail: data.thumbnail.url || null,
        trailer: data.trailer?.url || null,
        behindScene: data.behindTheScene?.url || null,
        poster: data.poster?.url || null,
        banner: data.banner?.url || null,
        galleryImages: data.images || [],
        website: project.website || "",
        twitter: project.twitter || "",
        facebook: project.facebook || "",
        instagram: project.instagram || "",
        duration: project.duration || "",
        countryOfOrigin:
          countryOptions.find((opt) => opt.label === project.countryOrigin) ||
          "",
        lyrics: project.lyrics || "",
        language:
          languageOptions.find((opt) => opt.label === project.language) || "",
        countryOfFilming:
          countryOptions.find(
            (opt) => opt.label === project.countryOfFilming
          ) || "",
        projectType:
          projectTypeOptions.find((opt) => opt.label === project.projectType) ||
          "",
        genres: updateGenres,
        completionDate: project.completionDate || "",
        studentProject: project.studentProject || false,
        nameOfSchool: project.schoolName || "",
        coverLetter: project.coverLetter || "",
        productionBudget: project.budget || "",
        shootingFormat: project.format || "",
        aspectRatio: project.aspectRation || "",
        filmColor: project.filmColor,
        camera: project.camera || "",
        lens: project.lens || "",
        focalLength: project.focalLength || "",
        shutterSpeed: project.shutterSpeed || "",
        aperture: project.aperture || "",
        isoFilm: project.iso || "",
        firstTimeFilmMaker: project.firstTimeFilmmaker || false,
        screeningsAwards: project.screeningsAwards || "",
        distributorInformation: project.distributorInformation || "",
        submitterStatement: project.statement || "",
        flag: updateFlags || "",
        directors: normalizeCredits(project.directors),
        writers: normalizeCredits(project.writers),
        producers: normalizeCredits(project.producers),
        keyCast: normalizeCredits(project.cast),
        otherCredits: normalizeCredits(project.otherCredits),
        rawCredits: normalizeCredits(project.rawCredits),
        subtitles: data.subtitlesFiles,
      });
    } catch (err) {
      console.error("Failed to fetch movie:", err);
    }
  }, [id]);

  const handleSubmit = async (values, { setSubmitting }) => {
    function convertAwards(screenings) {
      return (screenings || []).map((a) => ({
        name: a.eventName || "",
        premiere: a.premiere || "",
        city: a.cityName || "",
        country: a.country || "",
        date: a.screeningDate ? new Date(a.screeningDate).toISOString() : "",
        selection: a.selection === "Yes",
      }));
    }

    function convertDistributors(arr) {
      return (arr || []).map((d) => ({
        type: d.type || "",
        country: d.country || "",
        mediaRights: d.mediaRights || "",
      }));
    }
    try {
      const payload = {
        _id: movieData._id,
        submitter: {
          firstName: values.firstName,
          lastName: values.lastName,
          gender: values.gender,
          dob: values.birthdate,
          email: values.email,
          number: values.phone,
          address: values.homeAddress,
        },
        project: {
          ...movieData.project,
          title: values.projectTitle,
          synopsis: values.synopsis,
          lyrics: values.lyrics,
          website: values.projectWebsite,
          twitter: values.twitter,
          facebook: values.facebook,
          instagram: values.instagram,
          duration: values.duration,
          countryOrigin:
            values.countryOfOrigin?.label || values.countryOfOrigin || "",
          language: values.language.value,
          countryOfFilming:
            values.countryOfFilming?.label || values.countryOfFilming || "",
          projectType: values.projectType?.label || values.projectType || "",
          genres: values.genres.map((g) => g.value),
          completionDate: values.completionDate,
          studentProject: values.studentProject,
          schoolName: values.nameOfSchool,
          coverLetter: values.coverLetter,
          budget: values.productionBudget,
          format: values.shootingFormat,
          aspectRation: values.aspectRatio,
          filmColor: values.filmColor,
          camera: values.camera,
          lens: values.lens,
          focalLength: values.focalLength,
          shutterSpeed: values.shutterSpeed,
          aperture: values.aperture,
          iso: values.isoFilm,
          firstTimeFilmmaker: values.firstTimeFilmMaker,
          screeningsAwards: values.screeningsAwards,
          distributorInformation: values.distributorInformation,
          statement: values.submitterStatement,
          flag: values.flag.map((f) => f.value),
          directors: values.directors?.map(
            (p) => p.firstName + " " + p.lastName
          ),
          writers: values.writers?.map((p) => p.firstName + " " + p.lastName),
          producers: values.producers?.map(
            (p) => p.firstName + " " + p.lastName
          ),
          cast: values.keyCast?.map((p) => p.firstName + " " + p.lastName),
          otherCredits: values.otherCredits?.map(
            (p) => p.firstName + " " + p.lastName
          ),
          rawCredits: values.rawCredits?.map(
            (p) => p.firstName + " " + p.lastName
          ),
          awards: convertAwards(values.screenings),
          distributors: convertDistributors(values.distributors),
          images: values.galleryImages || [],
          file: values.file,
          trailer: values.trailer,
        },
        // thumbnail: values.thumbnail,
        thumbnail: {
          name: getFileNameFromUrl(values.thumbnail),
          url: values.thumbnail,
          type: "image",
        },
        // poster: values.poster,
        // banner: values.banner,
        banner: {
          name: getFileNameFromUrl(values.banner),
          url: values.banner,
          type: "image",
        },
        poster: {
          name: getFileNameFromUrl(values.poster),
          url: values.poster,
          type: "image",
        },
        subtitlesFiles: values.subtitles,
      };

      const url = `${APIS.UPDATE_UPLOADS}/?_id=${id}`;
      const res = await putApi(url, payload);
      if (res) {
        toast.push(
          <Notification type="success">File updated successfully!</Notification>
        );
        navigate("/app/film");
      }
    } catch (err) {
      console.error("Update error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (id && categories.length === 0) {
      fetchMovieDetails();
      fetchCategories();
    }
  }, [id]);

  return (
    <AdaptableCard>
      <Formik
        initialValues={movieData}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ errors, touched, values, isSubmitting, setFieldValue }) => {
          console.log({ values });
          return (
            <Form className="p-5">
              <FormContainer>
                <BasicFields
                  genderOptions={GENDER_OPTIONS}
                  flagOptions={FLAG_OPTIONS}
                  genreOptions={genreOptions}
                  isSubmitting={isSubmitting}
                  {...{ touched, errors, values, setFieldValue }}
                />
                <CreditsFields
                  values={values}
                  setFieldValue={setFieldValue}
                  {...{ touched, errors, values, setFieldValue }}
                />
                <StickyFooter
                  className="-mx-8 px-8 py-4 flex justify-between items-center"
                  stickyClass="border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                >
                  <div className="md:flex items-center">
                    <Button
                      size="sm"
                      type="button"
                      onClick={() => navigate("/app/film")}
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      variant="solid"
                      loading={isSubmitting}
                      icon={<AiOutlineSave />}
                      type="submit"
                      className="ml-3"
                    >
                      {isSubmitting ? "Saving..." : "Save"}
                    </Button>
                  </div>
                </StickyFooter>
              </FormContainer>
            </Form>
          );
        }}
      </Formik>
    </AdaptableCard>
  );
};

export default AddEditMovie;
