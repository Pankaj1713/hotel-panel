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
import language from "react-syntax-highlighter/dist/esm/languages/hljs/1c";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthdate: "",
  gender: "",
  homeAddress: "",
  projectTitle: "",
  projectTitleOriginal: "",
  synopsis: "",
  synopsisOriginal: "",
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
  trailerUrl: "",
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
  submitterBiography: "",
  flag: "",
  rating: "",
};

const validationSchema = Yup.object({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  phone: Yup.string().required("Required"),
  birthdate: Yup.string().required("Required"),
  gender: Yup.string().oneOf(["male", "female", "other"]).required("Required"),
  homeAddress: Yup.string().required("Required"),
  flag: Yup.mixed().required("Required"),
  rating: Yup.number().required("Required"),
  projectTitle: Yup.string().required("Required"),
  projectTitleOriginal: Yup.string().required("Required"),
  synopsis: Yup.string().required("Required"),
  synopsisOriginal: Yup.string().required("Required"),
  countryOfOrigin: Yup.mixed().required("Required"),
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

      console.log({ submitter });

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
        synopsisOriginal: project.synopsisOrg || "",
        movieFile: data.file?.url || null,
        thumbnail: data.trailerUrl || null,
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
        trailerUrl: data.trailer?.url || "",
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
        submitterBiography: project.biography || "",
        flag: FLAG_OPTIONS.find((opt) => opt.label === project.flag) || "",
        // flag: project.flag || "",
        rating: project.rating?.toString() || "",
        directors: normalizeCredits(project.directors),
        writers: normalizeCredits(project.writers),
        producers: normalizeCredits(project.producers),
        keyCast: normalizeCredits(project.cast),
        otherCredits: normalizeCredits(project.otherCredits),
        rawCredits: normalizeCredits(project.rawCredits),
      });
    } catch (err) {
      console.error("Failed to fetch movie:", err);
    }
  }, [id]);

  const handleSubmit = async (values, { setSubmitting }) => {
    function convertToFullNameArray(arr) {
      return (arr || []).map((person) => ({
        name: [person.firstName, person.lastName]
          .filter(Boolean)
          .join(" ")
          .trim(),
        bio: person.bio || "",
        image: person.image || "",
      }));
    }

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
        ...movieData,
        project: {
          ...movieData.project,
          title: values.projectTitle,
          orgTitle: values.projectTitleOriginal,
          synopsis: values.synopsis,
          synopsisOrg: values.synopsisOriginal,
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
          genres: values.genres?.value,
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
          biography: values.submitterBiography,
          rating: values.rating,
          flag: values.flag,
          directors: values?.project.directors,
          producers: values?.producers?.map(
            (person) => person.firstName + person.lastName
          ),
          cast: values?.keyCast?.map(
            (person) => person.firstName + person.lastName
          ),
          otherCredits: values?.otherCredits?.map(
            (person) => person.firstName + person.lastName
          ),
          rawCredits: values?.rawCredits?.map(
            (person) => person.firstName + person.lastName
          ),
          awards: convertAwards(values.screenings),
          distributors: convertDistributors(values.distributors),
        },
        thumbnail: values.thumbnail,
        poster: values.poster,
        banner: values.banner,
        images: values.galleryImages || [],
      };
      const url = `${APIS.UPDATE_UPLOADS}/?_id=${id}`;
      const res = await putApi(url, payload);
      if (res) {
        toast.push(
          <Notification type="success">File updated successfully!</Notification>
        );
        navigate("/app/movies");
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
                      onClick={() => navigate("/app/movies")}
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
