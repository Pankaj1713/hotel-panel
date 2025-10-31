import {
  Button,
  Checkbox,
  DatePicker,
  FormItem,
  Input,
  Select,
} from "components/ui";
import { Field, FieldArray } from "formik";
import React from "react";
import moment from "moment";
import { MuiTelInput } from "mui-tel-input";
import BannerImage from "components/custom/bannerImage";
import { countryOptions } from "../countryOptions";
import {
  FILM_COLOR_OPTIONS,
  languageOptions,
  projectTypeOptions,
  uploadFileToS3,
} from "utils/utils";

const BasicFields = ({
  touched,
  errors,
  values,
  setFieldValue,
  genderOptions,
  flagOptions,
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
          label="Gender (Optional)"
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
          {/* <Field
            name="flag"
            placeholder="* Set Flag"
            component={Select}
            options={flagOptions}
            value={values.flag}
            onChange={(val) => setFieldValue("flag", val)}
          /> */}
          <Field
            name="flag"
            placeholder="Flag(s) (optional)"
            component={Select}
            options={flagOptions}
            isMulti
            value={values.flag}
            onChange={(selected) =>
              setFieldValue("flag", selected ? selected.map((s) => s) : [])
            }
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
            label="Short Description"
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
            label="Thumbnail"
            invalid={errors.thumbnail && touched.thumbnail}
            errorMessage={errors.thumbnail}
          >
            <BannerImage
              fieldName="thumbnail"
              touched={touched}
              errors={errors}
              values={values}
              setFieldValue={setFieldValue}
              logo={values.thumbnail}
            />
          </FormItem>

          <FormItem
            label="Poster"
            invalid={errors.poster && touched.poster}
            errorMessage={errors.poster}
          >
            <BannerImage
              fieldName="poster"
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
              fieldName="banner"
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
        <div className="w-full md:grid-cols-2 gap-x-4 gap-y-4">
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

          {/* <FormItem
            label="Rating out of 10"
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
          </FormItem> */}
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

          {/* <FormItem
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
          </FormItem> */}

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
            disabled={!!values?.studentProject}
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
            type="number"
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
            name="filmColor"
            placeholder="* Select Film Color"
            component={Select}
            options={FILM_COLOR_OPTIONS}
            value={FILM_COLOR_OPTIONS.find(
              (opt) => opt.value === values.filmColor
            )}
            onChange={(selectedOption) =>
              setFieldValue("filmColor", selectedOption?.value)
            }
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
      </FormItem>{" "}
      <div className="col-span-2 w-full mt-4">
        <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 w-full">
          <div className="flex items-center justify-center relative mb-6">
            <p className="text-xl font-semibold text-center">
              Subtitle Files (optional)
            </p>
          </div>

          <FieldArray
            name="subtitles"
            render={(arrayHelpers) => (
              <div className="space-y-4">
                {values.subtitles && values.subtitles.length > 0
                  ? values.subtitles.map((sub, index) => {
                      return (
                        <div
                          key={index}
                          className="flex flex-col md:grid md:grid-cols-12 gap-3 items-center border border-gray-700 rounded-lg p-4"
                        >
                          {/* File Upload */}
                          <div className="w-full md:col-span-4">
                            <input
                              type="file"
                              accept=".vtt,.srt"
                              id={`subtitle-${index}`}
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.currentTarget.files?.[0];
                                if (!file) return;

                                try {
                                  const result = await uploadFileToS3(file);

                                  if (result.success) {
                                    arrayHelpers.replace(index, {
                                      language: sub.language,
                                      url: result.url,
                                    });
                                  }
                                } catch (err) {
                                  console.error("Subtitle upload error:", err);
                                }
                              }}
                            />
                            <label
                              htmlFor={`subtitle-${index}`}
                              className="block cursor-pointer bg-yellow-500 text-sm px-4 py-2 rounded-md text-center font-medium hover:bg-yellow-600 transition w-full"
                            >
                              {sub.file ? "Change File" : "Upload .VTT / .SRT"}
                            </label>

                            {sub.url && (
                              <p className="text-sm text-gray-300 truncate text-center text-green-500">
                                {typeof sub.url === "string"
                                  ? sub.url.split("/").pop()
                                  : sub.language}
                              </p>
                            )}
                          </div>

                          {/* Language Input */}
                          <div className="w-full md:col-span-6">
                            <Field
                              name={`subtitles.${index}.language`}
                              placeholder="Language"
                              className="w-full px-3 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                          </div>

                          {/* Remove Button */}
                          <div className="w-full md:col-span-2 flex justify-end mt-2 md:mt-0">
                            <button
                              type="button"
                              onClick={() => arrayHelpers.remove(index)}
                              className="w-full md:w-auto text-red-400 hover:text-red-600 text-sm font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      );
                    })
                  : null}

                {/* Add Subtitle */}
                <Button
                  type="button"
                  variant="solid"
                  className="w-full"
                  onClick={() =>
                    arrayHelpers.push({ file: null, language: "" })
                  }
                >
                  + Add More
                </Button>
              </div>
            )}
          />

          <p className="text-sm text-gray-400 mt-4 text-center">
            Supported formats: .vtt, .srt
          </p>
        </div>
      </div>
    </div>
  );
};

export default BasicFields;
