import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "~/shared/ui/";

const GreetingCard = () => {
  return (
    <Card className="w-4/5 lg:w-2/5 flex items-center">
      <CardHeader className="w-full items-center">
        <CardTitle className="text-center">Welcome to Application</CardTitle>
        <CardDescription className="self-center text-center">
          Easily view, edit, and create user profiles.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h3 className="leading-none font-semibold">Navigation</h3>
            <p className="text-muted-foreground text-sm">
              Use the sidebar menu to navigate through the app.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="leading-none font-semibold">Viewing</h3>
            <p className="text-muted-foreground text-sm">
              View and filter users on the Users page.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="leading-none font-semibold">Creating</h3>
            <p className="text-muted-foreground text-sm">
              Create and edit user profiles on the Edit page.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default GreetingCard;
