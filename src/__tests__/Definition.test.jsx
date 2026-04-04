import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DefinitionSection from "../components/Definition";

describe("DefinitionSection", () => {
    it("renders the title inside the toggle button", () => {
        render(
            <DefinitionSection title="Workflow" description="Is a configurable automated process" />
        );

        expect(
            screen.getByRole("button", { name: "Workflow" })
        ).toBeInTheDocument();
    });

    it("does not render the description initially", () => {
        render(
            <DefinitionSection title="Workflow" description="Is a configurable automated process" />
        );

        expect(screen.queryByText("Is a configurable automated process")).not.toBeInTheDocument();
    });

    it("shows the description after clicking the title button", async () => {
        const user = userEvent.setup();
        render(
            <DefinitionSection title="Workflow" description="Is a configurable automated process" />
        );

        await user.click(screen.getByRole("button", { name: "Workflow" }));

        expect(screen.getByText("Is a configurable automated process")).toBeInTheDocument();
    });

    it("hides the description after clicking the title button twice", async () => {
        const user = userEvent.setup();
        render(
            <DefinitionSection title="Workflow" description="Is a configurable automated process" />
        );

        const button = screen.getByRole("button", { name: "Workflow" });

        await user.click(button);
        expect(screen.getByText("Is a configurable automated process")).toBeInTheDocument();

        await user.click(button);
        expect(screen.queryByText("Is a configurable automated process")).not.toBeInTheDocument();
    });

    it("renders with docs container id and counter class on button", () => {
        const { container } = render(
            <DefinitionSection title="Term" description="Meaning" />
        );

        expect(container.querySelector("#docs")).toBeInTheDocument();
        expect(
            container.querySelector("button.counter")
        ).toBeInTheDocument();
    });

    it("handles empty description and still toggles paragraph element", async () => {
        const user = userEvent.setup();
        const { container } = render(
            <DefinitionSection title="Empty desc" description="" />
        );

        expect(container.querySelector("p")).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Empty desc" }));
        expect(container.querySelector("p")).toBeInTheDocument();
        expect(container.querySelector("p")).not.toHaveTextContent("");
    });
});