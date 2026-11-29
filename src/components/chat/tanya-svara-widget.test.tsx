import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { TanyaSvaraWidget } from "./tanya-svara-widget";
import type { AskSvaraRequest, AskSvaraServerResponse } from "@/lib/chat/chat-types";

describe("TanyaSvaraWidget", () => {
  beforeEach(() => {
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
    if (typeof localStorage !== "undefined" && typeof localStorage.clear === "function") {
      localStorage.clear();
    }
    if (typeof sessionStorage !== "undefined" && typeof sessionStorage.clear === "function") {
      sessionStorage.clear();
    }
  });

  it("tidak menampilkan launcher maupun panel sebelum opening gate selesai (entered=false)", () => {
    render(<TanyaSvaraWidget entered={false} />);
    expect(screen.queryByRole("button", { name: /Tanya Svāra/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("menampilkan launcher setelah opening gate selesai (entered=true) dengan ARIA lengkap", () => {
    render(<TanyaSvaraWidget entered={true} />);
    const launcher = screen.getByRole("button", { name: "Buka Tanya Svāra" });
    expect(launcher).toBeInTheDocument();
    expect(launcher).toHaveAttribute("aria-expanded", "false");
    expect(launcher).toHaveAttribute("aria-controls");
  });

  it("membuka panel, menutup via tombol X dan Escape, serta mengembalikan focus ke launcher", async () => {
    render(<TanyaSvaraWidget entered={true} />);
    const launcher = screen.getByRole("button", { name: "Buka Tanya Svāra" });

    fireEvent.click(launcher);
    const panel = screen.getByRole("dialog", { name: /Tanya Svāra/i });
    expect(panel).toBeInTheDocument();
    expect(launcher).toHaveAttribute("aria-expanded", "true");

    // Tutup via tombol X di header
    const closeBtn = screen.getByRole("button", { name: "Tutup panel chat" });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await waitFor(() => {
      expect(document.activeElement).toBe(launcher);
    });

    // Buka lagi lalu tutup via Escape
    fireEvent.click(launcher);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await waitFor(() => {
      expect(document.activeElement).toBe(launcher);
    });
  });

  it("mengirim pesan, menampilkan loading indicator, mencegah double submit, dan merender recommendation cards & sources", async () => {
    let resolveAsk!: (value: AskSvaraServerResponse) => void;
    const mockAsk = vi.fn(
      (_payload: AskSvaraRequest) =>
        new Promise<AskSvaraServerResponse>((resolve) => {
          resolveAsk = resolve;
        }),
    );
    const onSelectHeritage = vi.fn();

    render(<TanyaSvaraWidget entered={true} onAsk={mockAsk} onSelectHeritage={onSelectHeritage} />);

    fireEvent.click(screen.getByRole("button", { name: "Buka Tanya Svāra" }));
    const input = screen.getByLabelText("Pertanyaan untuk Tanya Svāra");
    fireEvent.change(input, { target: { value: "Ceritakan Keraton Solo" } });

    const sendBtn = screen.getByRole("button", { name: "Kirim pertanyaan" });
    fireEvent.click(sendBtn);
    // Double click saat loading tidak boleh memicu pemanggilan kedua
    fireEvent.click(sendBtn);

    expect(mockAsk).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent(/Svāra sedang menelusuri/i);

    resolveAsk({
      ok: true,
      data: {
        message: "Keraton Kasunanan Surakarta adalah pusat budaya Jawa.",
        mode: "mixed",
        recommendations: [
          {
            name: "Keraton Kasunanan Surakarta",
            description: "Di balik tembok keraton, kisah sebuah kota terus hidup.",
            location: "Baluwarti, Pasar Kliwon",
            category: "Situs Bersejarah",
            heritageId: "keraton",
          },
        ],
        sources: [
          {
            title: "Portal Pariwisata Surakarta",
            url: "https://surakarta.go.id",
          },
        ],
      },
    });

    await waitFor(() => {
      expect(
        screen.getByText("Keraton Kasunanan Surakarta adalah pusat budaya Jawa."),
      ).toBeInTheDocument();
    });

    expect(screen.getByText("Kurasi SVARA")).toBeInTheDocument();
    expect(screen.getByText("Baluwarti, Pasar Kliwon")).toBeInTheDocument();
    expect(screen.getByText("Portal Pariwisata Surakarta")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Buka cerita editorial/i }));
    expect(onSelectHeritage).toHaveBeenCalledWith("keraton");
  });

  it("mempertahankan riwayat saat panel ditutup & dibuka kembali, tetapi tidak menggunakan persistent storage dan hilang saat unmount/tab baru", async () => {
    const mockAsk = vi.fn().mockResolvedValue({
      ok: true,
      data: {
        message: "Batik klasik Solo dikenal dengan warna sogan.",
        mode: "knowledge",
        recommendations: [],
        sources: [],
      },
    } satisfies AskSvaraServerResponse);

    const { unmount } = render(<TanyaSvaraWidget entered={true} onAsk={mockAsk} />);

    fireEvent.click(screen.getByRole("button", { name: "Buka Tanya Svāra" }));
    const input = screen.getByLabelText("Pertanyaan untuk Tanya Svāra");
    fireEvent.change(input, { target: { value: "Apa makna batik?" } });
    fireEvent.submit(input.closest("form")!);

    await waitFor(() => {
      expect(screen.getByText("Batik klasik Solo dikenal dengan warna sogan.")).toBeInTheDocument();
    });

    // Tutup dan buka kembali — riwayat tetap ada
    fireEvent.click(screen.getByRole("button", { name: "Tutup panel chat" }));
    fireEvent.click(screen.getByRole("button", { name: "Buka Tanya Svāra" }));
    expect(screen.getByText("Apa makna batik?")).toBeInTheDocument();
    expect(screen.getByText("Batik klasik Solo dikenal dengan warna sogan.")).toBeInTheDocument();

    // Tidak ada sources jika kosong
    expect(screen.queryByText("Sumber rujukan")).not.toBeInTheDocument();

    expect(typeof localStorage !== "undefined" ? localStorage.length : 0).toBe(0);
    expect(typeof sessionStorage !== "undefined" ? sessionStorage.length : 0).toBe(0);

    // Simulasi refresh / tab baru (unmount + render baru)
    unmount();
    render(<TanyaSvaraWidget entered={true} onAsk={mockAsk} />);
    fireEvent.click(screen.getByRole("button", { name: "Buka Tanya Svāra" }));
    expect(screen.queryByText("Apa makna batik?")).not.toBeInTheDocument();
  });

  it("menangani error dan menyediakan retry sambil mempertahankan riwayat percakapan", async () => {
    const mockAsk = vi
      .fn<(payload: AskSvaraRequest) => Promise<AskSvaraServerResponse>>()
      .mockResolvedValueOnce({
        ok: false,
        error: "Layanan Tanya Svāra sedang sibuk.",
      })
      .mockResolvedValueOnce({
        ok: true,
        data: {
          message: "Berhasil terhubung kembali.",
          mode: "knowledge",
          recommendations: [],
          sources: [],
        },
      });

    render(<TanyaSvaraWidget entered={true} onAsk={mockAsk} />);
    fireEvent.click(screen.getByRole("button", { name: "Buka Tanya Svāra" }));

    const input = screen.getByLabelText("Pertanyaan untuk Tanya Svāra");
    fireEvent.change(input, { target: { value: "Halo Svāra" } });
    fireEvent.submit(input.closest("form")!);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Layanan Tanya Svāra sedang sibuk.");
    });

    // Pesan user tetap ada di riwayat
    expect(screen.getByText("Halo Svāra")).toBeInTheDocument();

    // Klik retry
    fireEvent.click(screen.getByRole("button", { name: /Coba lagi/i }));
    await waitFor(() => {
      expect(screen.getByText("Berhasil terhubung kembali.")).toBeInTheDocument();
    });
    expect(mockAsk).toHaveBeenCalledTimes(2);
  });
});
