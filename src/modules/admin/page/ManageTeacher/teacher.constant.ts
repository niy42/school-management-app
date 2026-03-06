import * as Yup from "yup";

export interface TeacherProps {
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  qualifications: string;
  role: string;
  address: string;
  startDate: string | Date | null;
  emergencyTitle: string;
  emergencyFirstName: string;
  emergencyLastName: string;
  emergencyRelationship: string;
  emergencyPhone: string;
  emergencyEmail: string;
  emergencyAddress: string;
  notes: string;
}

export const initialValue: TeacherProps = {
  title: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  qualifications: "",
  role: "",
  address: "",
  startDate: null,
  emergencyTitle: "",
  emergencyFirstName: "",
  emergencyLastName: "",
  emergencyRelationship: "",
  emergencyPhone: "",
  emergencyEmail: "",
  emergencyAddress: "",
  notes: "",
};

export const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
  qualifications: Yup.string().required("Qualification is required"),
  address: Yup.string().required("Address is required"),
  emergencyTitle: Yup.string().required("Title is required"),
  emergencyFirstName: Yup.string().required("First name is required"),
  emergencyLastName: Yup.string().required("Last name is required"),
  emergencyPhone: Yup.string().required("Emergency phone number is required"),
  emergencyEmail: Yup.string().required("Emergency email is required"),
  notes: Yup.string().required("First name is required"),
  emergencyAddress: Yup.string().required("Address is required"),
});

export const QualificationOptions = [
  "NCE (Nigeria Certificate in Education)",
  "B.Ed (Bachelor of Education)",
  "B.Sc (Ed) - Bachelor of Science in Education",
  "B.A (Ed) - Bachelor of Arts in Education)",
  "M.Ed (Master of Education)",
  "PGDE (Postgraduate Diploma in Education)",
  "PhD (Doctor of Philosophy in Education)",
  "B.Sc (Bachelor of Science)",
  "B.A (Bachelor of Arts)",
  "Special Education Certificate",
  "Child Psychology Diploma",
  "B.Mus (Bachelor of Music)",
  "B.Fine Arts / B.A (Fine Arts)",
  "Others",
];

export const RoleOptions = [
  "Lead Teacher",
  "Assistant Teacher",
  "Subject Teacher",
  "Support Staff",
];

export const TitleOptions = ["Mr", "Mrs", "Miss", "Dr", "Prof"];

export const RelationshipOptions = ["Mother", "Father", "Guardian", "Sibling", "Other"];
