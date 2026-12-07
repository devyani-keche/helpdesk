import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { CreateTicketForm } from "@/components/tickets/CreateTicketForm";
import { store } from "@/lib/store/store";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

function renderForm() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });

  return render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <CreateTicketForm />
      </QueryClientProvider>
    </Provider>,
  );
}

describe("CreateTicketForm", () => {
  it("shows required-field messages when submitted empty", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole("button", { name: "Create ticket" }));

    expect(screen.getByText("Title is required")).toBeInTheDocument();
    expect(screen.getByText("Requester is required")).toBeInTheDocument();
    expect(screen.getByText("Description is required")).toBeInTheDocument();
    expect(screen.getByText("Priority is required")).toBeInTheDocument();
  });
});
