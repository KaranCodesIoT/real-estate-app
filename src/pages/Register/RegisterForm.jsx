import { useState } from "react";
import RoleSelection from "./RoleSelection";
import ClientForm from "./ClientForm";
import ProfessionalForm from "./ProfessionalForm";
import "./register.css";

const RegisterForm = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };

  return (
    <div className="register-page">
      <div className="register-card">
        {step === 1 && <RoleSelection onSelect={handleRoleSelect} />}

        {step === 2 && role === "client" && <ClientForm />}

        {step === 2 && role === "professional" && <ProfessionalForm />}
      </div>
    </div>
  );
};

export default RegisterForm;
