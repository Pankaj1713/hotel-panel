import { Checkbox, DatePicker, FormItem, Input, Select } from "components/ui";
import { Field, FieldArray } from "formik";
import React from "react";
import moment from "moment";
import { MuiTelInput } from "mui-tel-input";
import BannerImage from "components/custom/bannerImage";
import { countryOptions } from "../countryOptions";
import { languageOptions, projectTypeOptions } from "utils/utils";
import BannerVideo from "components/custom/bannerVideo";

const BasicFields = ({
  touched,
  errors,
  values,
  setFieldValue,
  genderOptions,
  genreOptions,
}) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
        <FormItem
          label="First Name"
          invalid={errors?.firstName && touched?.firstName}
          errorMessage={errors?.firstName}
        >
          <Field
            type="text"
            autoComplete="off"
            name="firstName"
            placeholder="* First Name"
            component={Input}
          />
        </FormItem>
        <FormItem
          label="Last Name"
          invalid={errors?.lastName && touched?.lastName}
          errorMessage={errors?.lastName}
        >
          <Field
            type="text"
            autoComplete="off"
            name="lastName"
            placeholder="* Last Name"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Birthdate"
          invalid={errors?.birthdate && touched?.birthdate}
          errorMessage={errors?.birthdate}
        >
          <Field
            component={DatePicker}
            name="birthdate"
            value={
              values?.birthdate ? moment(values?.birthdate).toDate() : null
            }
            placeholder="Select Birthdate"
            onChange={(date) =>
              setFieldValue(
                "birthdate",
                date ? moment(date).format("YYYY-MM-DD") : ""
              )
            }
          />
        </FormItem>

        <FormItem
          label="Gender"
          invalid={errors?.gender && touched?.gender}
          errorMessage={errors?.gender}
        >
          <Field
            name="gender"
            placeholder="* Select Gender"
            component={Select}
            options={genderOptions}
            value={genderOptions.find((opt) => opt.value === values.gender)}
            onChange={(selectedOption) =>
              setFieldValue("gender", selectedOption?.value)
            }
          />
        </FormItem>

        <FormItem
          label="Email Address"
          invalid={errors?.email && touched?.email}
          errorMessage={errors?.email}
        >
          <Field
            type="email"
            autoComplete="off"
            name="email"
            placeholder="* Email Address"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Phone Number"
          invalid={errors?.phone && touched?.phone}
          errorMessage={errors?.phone}
        >
          <MuiTelInput
            defaultCountry="GB"
            value={values.phone}
            onChange={(value) => setFieldValue("phone", value)}
            fullWidth
            variant="outlined"
            error={Boolean(errors?.phone && touched?.phone)}
            sx={{
              "& .MuiOutlinedInput-root": {
                padding: "0px",
                height: "44px",
                borderRadius: "6px",
              },
              "& .MuiInputBase-input": {
                padding: "8px 10px",
                fontSize: "14px",
                height: "100%",
                boxSizing: "border-box",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#d1d5db",
              },
            }}
          />
        </FormItem>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
        <FormItem
          label="Home Address"
          invalid={errors?.homeAddress && touched?.homeAddress}
          errorMessage={errors?.homeAddress}
        >
          <Field
            type="text"
            autoComplete="off"
            name="homeAddress"
            placeholder="* Home Address"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Flag"
          invalid={errors?.flag && touched?.flag}
          errorMessage={errors?.flag}
        >
          <Field
            type="text"
            autoComplete="off"
            name="flag"
            placeholder="* Set Flag"
            component={Input}
          />
        </FormItem>
      </div>

      <div>
        <div className="text-lg font-bold my-4">Project information</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
          <FormItem
            label="Project Title"
            invalid={errors?.projectTitle && touched?.projectTitle}
            errorMessage={errors?.projectTitle}
          >
            <Field
              type="text"
              name="projectTitle"
              placeholder="* Project Title"
              component={Input}
            />
          </FormItem>

          <FormItem
            label="Project Title (Original)"
            invalid={
              errors?.projectTitleOriginal && touched?.projectTitleOriginal
            }
            errorMessage={errors?.projectTitleOriginal}
          >
            <Field
              type="text"
              name="projectTitleOriginal"
              placeholder="* Project Title Original"
              component={Input}
            />
          </FormItem>

          <FormItem
            label="Synopsis"
            invalid={errors?.synopsis && touched?.synopsis}
            errorMessage={errors?.synopsis}
          >
            <Field
              as="textarea"
              name="synopsis"
              placeholder="* Synopsis"
              component={Input}
            />
          </FormItem>
          <FormItem
            label="Synopsis (Original)"
            invalid={errors?.synopsisOriginal && touched?.synopsisOriginal}
            errorMessage={errors?.synopsisOriginal}
          >
            <Field
              as="textarea"
              name="synopsisOriginal"
              placeholder="* Synopsis Original"
              component={Input}
            />
          </FormItem>

          <FormItem
            label="Movie"
            invalid={errors.movie && touched.movie}
            errorMessage={errors.movie}
          >
            <BannerVideo
              touched={touched}
              errors={errors}
              values={values}
              setFieldValue={setFieldValue}
              video={values.movieFile}
            />
          </FormItem>

          <FormItem
            label="Thumbnail"
            invalid={errors.thumbnail && touched.thumbnail}
            errorMessage={errors.thumbnail}
          >
            <BannerImage
              touched={touched}
              errors={errors}
              values={values}
              setFieldValue={setFieldValue}
              logo={values.thumbnail}
            />
          </FormItem>

          <FormItem
            label="Movie Trailer"
            invalid={errors.trailer && touched.trailer}
            errorMessage={errors.trailer}
          >
            <BannerVideo
              touched={touched}
              errors={errors}
              values={values}
              setFieldValue={setFieldValue}
              video={values.trailer}
            />
          </FormItem>

          <FormItem
            label="Behind the scene"
            invalid={errors.behindTheScene && touched.behindTheScene}
            errorMessage={errors.behindTheScene}
          >
            <BannerVideo
              touched={touched}
              errors={errors}
              values={values}
              setFieldValue={setFieldValue}
              video={values.behindTheScene}
            />
          </FormItem>
          <FormItem
            label="Poster"
            invalid={errors.poster && touched.poster}
            errorMessage={errors.poster}
          >
            <BannerImage
              touched={touched}
              errors={errors}
              values={values}
              setFieldValue={setFieldValue}
              logo={values.poster}
            />
          </FormItem>
          <FormItem
            label="Banner"
            invalid={errors.banner && touched.banner}
            errorMessage={errors.banner}
          >
            <BannerImage
              touched={touched}
              errors={errors}
              values={values}
              setFieldValue={setFieldValue}
              logo={values.banner}
            />
          </FormItem>
        </div>
      </div>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
          <FormItem
            label="Project Website"
            invalid={errors?.projectWebsite && touched?.projectWebsite}
            errorMessage={errors?.projectWebsite}
          >
            <Field
              type="text"
              name="projectWebsite"
              placeholder="Project Website"
              component={Input}
            />
          </FormItem>

          <FormItem
            label="Rating"
            invalid={errors?.rating && touched?.rating}
            errorMessage={errors?.rating}
          >
            <Field
              type="number"
              autoComplete="off"
              name="rating"
              placeholder="* Set Rating"
              component={Input}
            />
          </FormItem>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
          <FormItem label="Twitter">
            <Field
              type="text"
              name="twitter"
              placeholder="Twitter"
              component={Input}
            />
          </FormItem>
          <FormItem label="Facebook">
            <Field
              type="text"
              name="facebook"
              placeholder="Facebook"
              component={Input}
            />
          </FormItem>
          <FormItem label="Instagram">
            <Field
              type="text"
              name="instagram"
              placeholder="Instagram"
              component={Input}
            />
          </FormItem>
          <FormItem
            label="Duration"
            invalid={errors?.duration && touched?.duration}
            errorMessage={errors?.duration}
          >
            <Field
              type="text"
              name="duration"
              placeholder="Duration (in minutes)"
              component={Input}
            />
          </FormItem>

          <FormItem
            label="Country of Origin"
            invalid={errors?.countryOfOrigin && touched?.countryOfOrigin}
            errorMessage={errors?.countryOfOrigin}
          >
            <Field
              name="countryOfOrigin"
              component={Select}
              placeholder="Country of Origin"
              options={countryOptions}
              value={values?.countryOfOrigin}
              onChange={(val) => setFieldValue("countryOfOrigin", val)}
            />
          </FormItem>

          <FormItem
            label="Lyrics"
            invalid={errors?.lyrics && touched?.lyrics}
            errorMessage={errors?.lyrics}
          >
            <Field
              as="textarea"
              name="lyrics"
              placeholder="Lyrics"
              component={Input}
            />
          </FormItem>

          <FormItem
            label="Language"
            invalid={errors?.language && touched?.language}
            errorMessage={errors?.language}
          >
            <Field
              name="language"
              component={Select}
              placeholder="Language"
              options={languageOptions}
              value={values?.language}
              onChange={(val) => setFieldValue("language", val)}
            />
          </FormItem>

          <FormItem
            label="Trailer URL"
            invalid={errors?.trailerUrl && touched?.trailerUrl}
            errorMessage={errors?.trailerUrl}
          >
            <Field
              type="text"
              name="trailerUrl"
              placeholder="Trailer URL"
              component={Input}
            />
          </FormItem>

          <FormItem
            label="Country of Filming"
            invalid={errors?.countryOfFilming && touched?.countryOfFilming}
            errorMessage={errors?.countryOfFilming}
          >
            <Field
              name="countryOfFilming"
              component={Select}
              placeholder="Country of Filming"
              options={countryOptions}
              value={values?.countryOfFilming}
              onChange={(val) => setFieldValue("countryOfFilming", val)}
            />
          </FormItem>

          <FormItem
            label="Project Type"
            invalid={errors?.projectType && touched?.projectType}
            errorMessage={errors?.projectType}
          >
            <Field
              name="projectType"
              component={Select}
              placeholder="Project Type"
              options={projectTypeOptions}
              value={values?.projectType}
              onChange={(val) => setFieldValue("projectType", val)}
            />
          </FormItem>

          <FormItem
            label="Genres"
            invalid={errors?.genres && touched?.genres}
            errorMessage={errors?.genres}
          >
            <Field
              name="genres"
              component={Select}
              isMulti
              placeholder="Genres"
              options={genreOptions}
              value={values?.genres}
              onChange={(val) => setFieldValue("genres", val)}
            />
          </FormItem>

          <FormItem
            label="Completion Date"
            invalid={errors?.completionDate && touched?.completionDate}
            errorMessage={errors?.completionDate}
          >
            <Field
              component={DatePicker}
              name="completionDate"
              value={
                values?.completionDate
                  ? moment(values?.completionDate).toDate()
                  : null
              }
              placeholder="Select Completion Date"
              onChange={(date) =>
                setFieldValue(
                  "completionDate",
                  date ? moment(date).format("YYYY-MM-DD") : ""
                )
              }
            />
          </FormItem>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
        <FormItem
          label="Student Project"
          invalid={errors?.studentProject && touched?.studentProject}
          errorMessage={errors?.studentProject}
        >
          <label
            htmlFor="studentProject"
            className="w-full p-3 bg-bgGray border border-borderColor text-paragraphColor rounded-md flex items-center focus:outline-none"
          >
            <Checkbox
              name="studentProject"
              checked={values.studentProject}
              onChange={(checked) => setFieldValue("studentProject", checked)}
            >
              Student Project
            </Checkbox>
          </label>
        </FormItem>

        <FormItem
          label="Name of School"
          invalid={errors?.nameOfSchool && touched?.nameOfSchool}
          errorMessage={errors?.nameOfSchool}
        >
          <Field
            type="text"
            name="nameOfSchool"
            placeholder="School Name"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Cover Letter"
          invalid={errors?.coverLetter && touched?.coverLetter}
          errorMessage={errors?.coverLetter}
        >
          <Field
            as="textarea"
            name="coverLetter"
            placeholder="Cover Letter"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Production Budget"
          invalid={errors?.productionBudget && touched?.productionBudget}
          errorMessage={errors?.productionBudget}
        >
          <Field
            type="text"
            name="productionBudget"
            placeholder="Production Budget"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Shooting Format"
          invalid={errors?.shootingFormat && touched?.shootingFormat}
          errorMessage={errors?.shootingFormat}
        >
          <Field
            type="text"
            name="shootingFormat"
            placeholder="Shooting Format"
            component={Input}
          />
        </FormItem>
        <FormItem
          label="Aspect Ratio"
          invalid={errors?.aspectRatio && touched?.aspectRatio}
          errorMessage={errors?.aspectRatio}
        >
          <Field
            type="text"
            name="aspectRatio"
            placeholder="Aspect Ratio"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Film Color"
          invalid={errors?.filmColor && touched?.filmColor}
          errorMessage={errors?.filmColor}
        >
          <Field
            type="text"
            name="filmColor"
            placeholder="Film Color"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Camera"
          invalid={errors?.camera && touched?.camera}
          errorMessage={errors?.camera}
        >
          <Field
            type="text"
            name="camera"
            placeholder="Camera"
            component={Input}
          />
        </FormItem>
        <FormItem
          label="Lens"
          invalid={errors?.lens && touched?.lens}
          errorMessage={errors?.lens}
        >
          <Field type="text" name="lens" placeholder="Lens" component={Input} />
        </FormItem>

        <FormItem
          label="Focal Length"
          invalid={errors?.focalLength && touched?.focalLength}
          errorMessage={errors?.focalLength}
        >
          <Field
            type="text"
            name="focalLength"
            placeholder="Focal Length"
            component={Input}
          />
        </FormItem>
        <FormItem
          label="Shutter Speed"
          invalid={errors?.shutterSpeed && touched?.shutterSpeed}
          errorMessage={errors?.shutterSpeed}
        >
          <Field
            type="text"
            name="shutterSpeed"
            placeholder="Shutter Speed"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Aperture"
          invalid={errors?.aperture && touched?.aperture}
          errorMessage={errors?.aperture}
        >
          <Field
            type="text"
            name="aperture"
            placeholder="Aperture"
            component={Input}
          />
        </FormItem>
        <FormItem
          label="ISO Film"
          invalid={errors?.isoFilm && touched?.isoFilm}
          errorMessage={errors?.isoFilm}
        >
          <Field
            type="text"
            name="isoFilm"
            placeholder="ISO Film"
            component={Input}
          />
        </FormItem>

        <FormItem
          label="Screenings & Awards"
          invalid={errors?.screeningsAwards && touched?.screeningsAwards}
          errorMessage={errors?.screeningsAwards}
        >
          <Field
            as="textarea"
            name="screeningsAwards"
            placeholder="Screenings & Awards"
            component={Input}
          />
        </FormItem>
      </div>

      <FormItem
        label="First Time Film Maker"
        invalid={errors?.studentProject && touched?.studentProject}
        errorMessage={errors?.studentProject}
      >
        <label
          htmlFor="firstTimeFilmMaker"
          className="w-full p-3 bg-bgGray border border-borderColor text-paragraphColor rounded-md flex items-center focus:outline-none"
        >
          <Checkbox
            name="firstTimeFilmMaker"
            checked={values.firstTimeFilmMaker}
            onChange={(checked) => setFieldValue("firstTimeFilmMaker", checked)}
          >
            First Time Film Maker
          </Checkbox>
        </label>
      </FormItem>

      <FormItem
        label="Distributor Information"
        invalid={
          errors?.distributorInformation && touched?.distributorInformation
        }
        errorMessage={errors?.distributorInformation}
      >
        <Field
          as="textarea"
          name="distributorInformation"
          placeholder="Distributor Information"
          component={Input}
        />
      </FormItem>
      <FormItem
        label="Submitter Statement"
        invalid={errors?.submitterStatement && touched?.submitterStatement}
        errorMessage={errors?.submitterStatement}
      >
        <Field
          as="textarea"
          name="submitterStatement"
          placeholder="Submitter Statement"
          component={Input}
        />
      </FormItem>
      <FormItem
        label="Submitter Biography"
        invalid={errors?.submitterBiography && touched?.submitterBiography}
        errorMessage={errors?.submitterBiography}
      >
        <Field
          as="textarea"
          name="submitterBiography"
          placeholder="Submitter Biography"
          component={Input}
        />
      </FormItem>
    </div>
  );
};

export default BasicFields;
