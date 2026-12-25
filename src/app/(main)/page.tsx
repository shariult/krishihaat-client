import Link from "next/link";
import Container from "@/components/ui/common/Container";

function Home() {
  return (
    <>
      <Container el={"header"}>
        <h1 className="heading-1 mb-6">Welcome to Website Builder!</h1>
        <p className="mb-3 text-muted">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora eaque
          ipsam totam perferendis dolorem?
        </p>
        <div className="btn-box">
          <Link href={"/about-us"} className="btn btn-primary">
            About Us
          </Link>
        </div>
      </Container>
    </>
  );
}

export default Home;
