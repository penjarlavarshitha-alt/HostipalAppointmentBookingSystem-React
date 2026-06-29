import { useState } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";

function BookingForm() {
  // STEP CONTROL
  const [step, setStep] = useState(1);

  // STEP 1 DATA
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  // STEP 2 DATA
  const [specialization, setSpecialization] = useState("");
  const [doctor, setDoctor] = useState("");

  // LOCAL DOCTOR DATA
  const doctorsData = {
    Cardiology: [
      { id: 1, name: "Dr. Rajesh Kumar" },
      { id: 2, name: "Dr. Priya Sharma" },
      { id: 3, name: "Dr. Aravind Rao" },
    ],

    Neurology: [
      { id: 4, name: "Dr. Amit Verma" },
      { id: 5, name: "Dr. Sneha Reddy" },
      { id: 6, name: "Dr. Kiran Kumar" },
    ],

    Orthopedics: [
      { id: 7, name: "Dr. Arjun Rao" },
      { id: 8, name: "Dr. Kavya Patel" },
      { id: 9, name: "Dr. Sandeep Reddy" },
    ],

    Dermatology: [
      { id: 10, name: "Dr. Neha Gupta" },
      { id: 11, name: "Dr. Rahul Mehta" },
      { id: 12, name: "Dr. Swathi Rao" },
    ],
  };

  const doctors = doctorsData[specialization] || [];

  // STEP 3 DATA
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // STEP 4 LOADING
  const [loading, setLoading] = useState(false);

  // NEXT STEP
  const nextStep = () => {
    if (step === 1) {
      if (!name || !age) {
        alert("Please fill Name and Age");
        return;
      }
    }

    if (step === 2) {
      if (!specialization || !doctor) {
        alert("Please select Specialization and Doctor");
        return;
      }
    }

    if (step === 3) {
      if (!date || !time) {
        alert("Please select Date and Time");
        return;
      }
    }

    setStep((prev) => prev + 1);
  };

  // PREVIOUS STEP
  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  // FINAL SUBMIT
  const submitBooking = async () => {
    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    setLoading(false);

    alert("Appointment Booked Successfully!");

    // Reset Form
    setStep(1);
    setName("");
    setAge("");
    setSpecialization("");
    setDoctor("");
    setDate("");
    setTime("");
  };

  // STEP 1
  if (step === 1) {
    return (
      <Step1
        name={name}
        setName={setName}
        age={age}
        setAge={setAge}
        nextStep={nextStep}
      />
    );
  }

  // STEP 2
  if (step === 2) {
    return (
      <Step2
        specialization={specialization}
        setSpecialization={setSpecialization}
        doctor={doctor}
        setDoctor={setDoctor}
        doctors={doctors}
        loadingDoctors={false}
        nextStep={nextStep}
        prevStep={prevStep}
      />
    );
  }

  // STEP 3
  if (step === 3) {
    return (
      <Step3
        date={date}
        setDate={setDate}
        time={time}
        setTime={setTime}
        nextStep={nextStep}
        prevStep={prevStep}
      />
    );
  }

  // STEP 4
  if (step === 4) {
    return (
      <Step4
        name={name}
        age={age}
        specialization={specialization}
        doctor={doctor}
        date={date}
        time={time}
        prevStep={prevStep}
        submitBooking={submitBooking}
        loading={loading}
      />
    );
  }

  return null;
}

export default BookingForm;