import EducationManager from "@/components/dashboard/pages/education/education-manager";

export default async function EducationPage() {


    const res = await fetch('http://localhost:3000/api/education');

    const resData = await res.json();

    const data = resData.data;

    return (
        <EducationManager
            educationItems={data ?? []}
        />
    );
}
