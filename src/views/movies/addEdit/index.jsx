import { AdaptableCard, StickyFooter } from "components/shared";
import { Button, FormContainer } from "components/ui";
import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import BasicFields from "./basicFields";
import * as Yup from "yup";
import { AiOutlineSave } from "react-icons/ai";
import CreditsFields from "./CreditsFields";
import { useNavigate, useParams } from "react-router-dom";
import { getApi } from "services/CommonService";
import { APIS } from "constants/api.constant";
import { countryOptions } from "./countryOptions";

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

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
  directors: [], // updated: now string[]
  writers: [], // updated
  producers: [], // updated
  keyCast: [], // updated
  otherCredits: [], // updated
  rawCredits: [], // updated
  flag: "",
  rating: "",
};

const AddEditMovie = () => {
  const [catepries, setCategories] = useState([]);
  const [movies, setMovies] = useState(initialValues);
  const { id } = useParams();
  const navigate = useNavigate();

  const SignupSchema = Yup.object().shape({
    firstName: Yup.string().required("Required"),
    lastName: Yup.string().required("Required"),
    email: Yup.string().email("Invalid").required("Required"),
    phone: Yup.string().required("Required"),
    birthdate: Yup.string().required("Required"),
    gender: Yup.mixed()
      .required("Gender is required")
      .oneOf(["male", "female", "other"], "Invalid gender"),
    homeAddress: Yup.string().required("Required"),
    flag: Yup.string().required("Required"),
    rating: Yup.number().required("Required"),
    projectTitle: Yup.string().required("Required"),
    projectTitleOriginal: Yup.string().required("Required"),
    synopsis: Yup.string().required("Required"),
    synopsisOriginal: Yup.string().required("Required"),
    countryOfOrigin: Yup.string().required("Required"),
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const URL = `${APIS.GET_MOVIE}?_id=${id}`;
        const res = await getApi(URL);
        const data = res?.data;

        if (data) {
          const { submitter = {}, project = {} } = data;
          console.log({ data });

          const transformedData = {
            firstName: submitter.firstName || "",
            lastName: submitter.lastName || "",
            email: submitter.email || "",
            phone: submitter.number || "",
            birthdate: submitter.dob || "",
            gender: submitter.gender || "",
            homeAddress: submitter.address || "",
            projectTitle: project.title || "",
            projectTitleOriginal: project.orgTitle || "",
            synopsis: project.synopsis || "",
            synopsisOriginal: project.synopsisOrg || "",
            movieFile: data.file?.url || null,
            thumbnail: data.thumbnail?.url || null,
            trailer: data.trailer?.url || null,
            behindScene: data.behindTheScene?.url || null,
            poster: data.poster?.url || null,
            banner: data.banner?.url || null,
            galleryImages: data.images || [],
            projectWebsite: project.website || "",
            twitter: project.twitter || "",
            facebook: project.facebook || "",
            instagram: project.instagram || "",
            duration: project.duration || "",
            countryOfOrigin:
              countryOptions.find(
                (opt) => opt.label === project.counrtyOrigin
              ) || "",

            lyrics: project.lyrics || "",
            language: project.language || "",
            trailerUrl: data.trailer?.url || "",
            countryOfFilming: project.countryOfFilming || "",
            projectType: project.projectType || "",
            genres: project.genres?.[0] || "",
            completionDate: project.completionDate || "",
            studentProject: project.studentProject || false,
            nameOfSchool: project.schoolName || "",
            coverLetter: project.coverLetter || "",
            productionBudget: project.budget || "",
            shootingFormat: project.format || "",
            aspectRatio: project.aspectRation || "",
            filmColor: project.filmColor || "",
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
            directors: project.directors || [],
            writers: project.writers || [],
            producers: project.producers || [],
            keyCast: project.cast || [],
            otherCredits: project.otherCredits || [],
            rawCredits: project.rawCredits || [],
          };

          setMovies(transformedData);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    if (id) fetchMovies();
  }, [id]);

  useEffect(() => {
    const fetchCategories = () => {
      getApi(APIS.CATEGORY)
        .then((res) => {
          setCategories(res?.data || []);
        })
        .catch((err) => console.error("Fetch error:", err));
    };

    fetchCategories();
  }, []);

  const genreOptions = catepries.map((genre) => ({
    label: genre.name,
    value: genre._id,
  }));

  const onSubmit = (values) => {
    console.log("Final Submitted Values: ", values);
  };

  return (
    <AdaptableCard>
      <Formik
        initialValues={movies}
        validationSchema={SignupSchema}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {({ errors, touched, values, isSubmitting, setFieldValue }) => {
          console.log({ values });
          return (
            <Form className="p-5">
              <FormContainer>
                <BasicFields
                  genderOptions={genderOptions}
                  isSubmitting={isSubmitting}
                  genreOptions={genreOptions}
                  {...{ touched, errors, values, setFieldValue }}
                />
                <CreditsFields values={values} setFieldValue={setFieldValue} />
                <StickyFooter
                  className="-mx-8 px-8 flex items-center justify-between py-4"
                  stickyClass="border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                >
                  <div className="md:flex items-center">
                    <Button
                      size="sm"
                      className="ltr:mr-3 rtl:ml-3"
                      type="button"
                      onClick={() => {
                        navigate("/app/movies");
                      }}
                    >
                      Discard
                    </Button>
                    <Button
                      size="sm"
                      variant="solid"
                      loading={isSubmitting}
                      icon={<AiOutlineSave />}
                      type="submit"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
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
