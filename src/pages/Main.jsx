import { Button } from "../components/button";

export default function Main() {
  return (
    <div className="p-10 flex gap-4">
      <Button variant="primary">Submit</Button>
      <Button variant="destructive">Next</Button>
      <Button variant="outline">Back</Button>
    </div>
  );
}
