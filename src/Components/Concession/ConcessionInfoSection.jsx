import React from "react";
import InputBox from "../../Widgets/Inputbox/Input_box";
import Dropdown from "../../Widgets/Dropdown/Dropdown";
import { Button } from "@mui/material";
import styles from "./ConcessionInfoSection.module.css";

const ConcessionInfoSection = ({ 
  handleNext, 
  setCouponDetails, 
  onCouponSubmit, 
  handleChange, 
  setFieldValue, 
  values, 
  errors, 
  touched, 
  validateForm, 
  setTouched 
}) => {
  const fields = [
    { label: "1st Year Concession", name: "yearConcession1st" },
    { label: "2nd Year Concession", name: "yearConcession2nd" },
    { label: "3rd Year Concession", name: "yearConcession3rd" },
    { label: "Given By", name: "givenBy" },
    { label: "Description", name: "description" },
    { label: "Authorized By", name: "authorizedBy" },
  ];

  const reasonOptions = ["MLA", "Merit", "Employee", "Other"];

  // Use props instead of useFormikContext
  // const { setFieldValue, values, errors, touched, validateForm, setTouched } = useFormikContext();

  const handleApplyCoupon = () => {
    setCouponDetails((prev) => ({ ...prev, code: values.coupon }));
    onCouponSubmit();
  };

  return (
    <div className={styles.Concession_Info_Section_concessionsContainer}>
      <div className={styles.Concession_Info_Section_applyCoupon}>
        <div>
        <div className={styles.Concession_Info_Section_applyCouponLabel}>
          <span className={styles.Concession_Info_Section_applyCouponLabelName}>Apply Coupon</span>
          <div className={styles.Concession_Info_Section_line}></div>
        </div>
         
    

      <div className={styles.Concession_Info_Section_couponSection}>
        <InputBox
          name="coupon"
          placeholder="Enter Coupon"
          className={styles.Concession_Info_Section_couponInput}
        />
        <Button
          variant="contained"
          className={styles.Concession_Info_Section_applyBtn}
          onClick={handleApplyCoupon}
        >
          Apply Coupon
        </Button>
      </div>
      </div>
      </div>
      <div className={styles.Concession_Info_Section_concessionsFields}>
        {fields.map((field, index) => {
          const isYearField = ["yearConcession1st", "yearConcession2nd", "yearConcession3rd"].includes(field.name);
          if (isYearField) {
            return (
              <div className={styles.Concession_Info_Section_concessionInput} key={index}>
                <InputBox
                  label={field.label}
                  name={field.name}
                  value={values[field.name] || ""}
                  onChange={(e) => {
                    // Use the handleChange prop to go through our input validation
                    handleChange(e);
                    
                    // Additional logic for touching other fields
                    const val = e.target.value;
                    const anyVal = String(val || "").trim() !== "";
                    if (anyVal) {
                      const others = ["yearConcession1st", "yearConcession2nd", "yearConcession3rd"].filter((n) => n !== field.name);
                      const touchObj = {};
                      others.forEach((n) => (touchObj[n] = touched[n] || false));
                      touchObj.givenBy = true;
                      touchObj.authorizedBy = true;
                      touchObj.reason = true;
                      touchObj.concessionWritten = true;
                      setTouched({ ...touched, ...touchObj });
                    }
                  }}
                />
                {touched[field.name] && errors[field.name] && (
                  <div className={styles.Concession_Info_Section_concessionError}>{errors[field.name]}</div>
                )}
              </div>
            );
          }
          return (
            <div className={styles.Concession_Info_Section_concessionInput} key={index}>
              <InputBox 
                label={field.label} 
                name={field.name}
                value={values[field.name] || ""}
                onChange={handleChange}
              />
              {touched[field.name] && errors[field.name] && (
                <div className={styles.Concession_Info_Section_concessionError}>{errors[field.name]}</div>
              )}
            </div>
          );
        })}

        <div className={styles.Concession_Info_Section_yesnoSection}>
          <label>Concession Written on Application</label>
         
          <div className={styles.Concession_Info_Section_yesnoButtons}>
            <Button
              variant={
                values.concessionWritten === "yes" ? "contained" : "outlined"
              }
              className={styles.Concession_Info_Section_yes}
              onClick={() => setFieldValue("concessionWritten", "yes")}
            >
              Yes
            </Button>
            <Button
              variant={
                values.concessionWritten === "no" ? "contained" : "outlined"
              }
              className={styles.Concession_Info_Section_no}
              onClick={() => setFieldValue("concessionWritten", "no")}
            >
              No
            </Button>
          </div>
          {touched.concessionWritten && errors.concessionWritten && (
            <div className={styles.Concession_Info_Section_concessionError}>{errors.concessionWritten}</div>
          )}
        </div>

        <div className={styles.Concession_Info_Section_dropdownSection}>
          <Dropdown
            dropdownname="Reason"
            name="reason"
            results={reasonOptions}
            value={values.reason || ""}
            onChange={(e) => setFieldValue("reason", e.target.value)}
          />
          {touched.reason && errors.reason && (
            <div className={styles.Concession_Info_Section_concessionError}>{errors.reason}</div>
          )}
        </div>
      </div>

      <div className={styles.Concession_Info_Section_proceedBtn}>
        <button
          type="button"
          className={styles.Concession_Info_Section_nextBtn}
          onClick={async () => {
            const errs = await validateForm();
            const toTouch = {};
            Object.keys(errs || {}).forEach((k) => (toTouch[k] = true));
            setTouched(toTouch);
            if (!errs || Object.keys(errs).length === 0) handleNext();
          }}
        >
          Proceed to Add Address
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
          >
            <path
              d="M5.5 11C4.94772 11 4.5 11.4477 4.5 12C4.5 12.5523 4.94772 13 5.5 13V11ZM21.2071 12.7071C21.5976 12.3166 21.5976 11.6834 21.2071 11.2929L14.8431 4.92893C14.4526 4.53841 13.8195 4.53841 13.4289 4.92893C13.0384 5.31946 13.0384 5.95262 13.4289 6.34315L19.0858 12L13.4289 17.6569C13.0384 18.0474 13.0384 18.6805 13.4289 19.0711C13.8195 19.4616 14.4526 19.4616 14.8431 19.0711L21.2071 12.7071ZM5.5 12V13H20.5V12V11H5.5V12Z"
              fill="white"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ConcessionInfoSection;