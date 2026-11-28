import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { normalizeMarkdown, sanitizeUrl } from "./markdown-utils";
import { MarkdownRenderer } from "./markdown-renderer";
import { TanyaSvaraWidget } from "./tanya-svara-widget";
import type { AskSvaraRequest, AskSvaraServerResponse } from "@/lib/chat/chat-types";

describe("normalizeMarkdown", () => {
  it("menormalisasi escaped bold \\*\\*teks\\*\\* menjadi **teks**", () => {
    const input = "cerita Keraton dimulai pada tahun \\*\\*1745\\*\\*.";
    expect(normalizeMarkdown(input)).toBe("cerita Keraton dimulai pada tahun **1745**.");
  });

  it("menormalisasi escaped underscore \\_\\_teks\\_\\_ menjadi __teks__", () => {
    const input = "tokoh penting \\_\\_Pakubuwono II\\_\\_.";
    expect(normalizeMarkdown(input)).toBe("tokoh penting __Pakubuwono II__.");
  });

  it("menormalisasi escaped italic \\*teks\\* menjadi *teks*", () => {
    const input = "sebuah seni \\*karawitan\\* klasik.";
    expect(normalizeMarkdown(input)).toBe("sebuah seni *karawitan* klasik.");
  });

  it("menormalisasi escaped link \\[teks\\]\\(url\\) menjadi [teks](url)", () => {
    const input = "kunjungi \\[Agenda Solo\\]\\(https://example.com/agenda\\).";
    expect(normalizeMarkdown(input)).toBe("kunjungi [Agenda Solo](https://example.com/agenda).");
  });

  it("menormalisasi literal \\n menjadi baris baru", () => {
    const input = "Baris 1\\n\\nBaris 2";
    expect(normalizeMarkdown(input)).toBe("Baris 1\n\nBaris 2");
  });

  it("tidak merusak teks biasa dan angka", () => {
    const input = "Harga tiket Rp15.000 untuk 2 orang.";
    expect(normalizeMarkdown(input)).toBe("Harga tiket Rp15.000 untuk 2 orang.");
  });
});

describe("sanitizeUrl", () => {
  it("menerima URL https valid", () => {
    expect(sanitizeUrl("https://example.com/path")).toBe("https://example.com/path");
  });

  it("menerima URL http valid", () => {
    expect(sanitizeUrl("http://example.com/path")).toBe("http://example.com/path");
  });

  it("menolak javascript: dan protokol berbahaya", () => {
    expect(sanitizeUrl("javascript:alert(1)")).toBeNull();
    expect(sanitizeUrl("data:text/html,<script>")).toBeNull();
    expect(sanitizeUrl("vbscript:msgbox")).toBeNull();
  });

  it("menolak URL string kosong atau invalid", () => {
    expect(sanitizeUrl("")).toBeNull();
    expect(sanitizeUrl("bukan-url")).toBeNull();
  });
});

describe("MarkdownRenderer Component", () => {
  it("merender contoh spesifik user tanpa karakter ** mentah", () => {
    const sample =
      "Rahayu, cerita Keraton dimulai pada tahun \\*\\*1745\\*\\*. **Pakubuwono II** mendirikan keraton tersebut.";
    const { container } = render(<MarkdownRenderer content={sample} />);

    // Memastikan tidak ada teks mentah \*\* atau ** di rendered output
    expect(container.textContent).not.toContain("\\*\\*");
    expect(container.textContent).not.toContain("**");

    // Elemen <strong> harus berisi "1745" dan "Pakubuwono II"
    const strongs = container.querySelectorAll("strong");
    expect(strongs.length).toBe(2);
    expect(strongs[0]?.textContent).toBe("1745");
    expect(strongs[1]?.textContent).toBe("Pakubuwono II");
  });

  it("merender headings, lists, dan link secara aman", () => {
    const markdown =
      "### Agenda Budaya\n\n- Acara 1 di [Solo](https://solo.go.id)\n- Acara 2\n\n> Catatan penting";
    const { container } = render(<MarkdownRenderer content={markdown} />);

    expect(container.querySelector("h4")).toHaveTextContent("Agenda Budaya");
    expect(container.querySelectorAll("li").length).toBe(2);
    const link = container.querySelector("a");
    expect(link).toHaveAttribute("href", "https://solo.go.id/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(container.querySelector("blockquote")).toHaveTextContent("Catatan penting");
  });
});

describe("TanyaSvaraWidget dengan MarkdownRenderer", () => {
  beforeEach(() => {
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  it("merender jawaban model dengan bold dan styling tanpa karakter ** mentah", async () => {
    const mockOnAsk = async (_payload: AskSvaraRequest): Promise<AskSvaraServerResponse> => ({
      ok: true,
      data: {
        message:
          "Rahayu, cerita Keraton dimulai pada tahun \\*\\*1745\\*\\*. **Pakubuwono II** mendirikan keraton tersebut.",
        mode: "knowledge",
        recommendations: [
          {
            name: "Keraton Kasunanan Surakarta",
            description: "Pusat budaya Jawa",
            category: "Heritage",
          },
        ],
        sources: [
          {
            title: "Info Solo",
            url: "https://example.com/solo",
          },
        ],
      },
    });

    render(<TanyaSvaraWidget entered={true} onAsk={mockOnAsk} />);

    // Buka panel chat
    const launcher = screen.getByRole("button", { name: "Buka Tanya Svāra" });
    fireEvent.click(launcher);

    // Klik salah satu quick prompt untuk trigger jawaban
    const quickBtn = screen.getByRole("button", {
      name: "Ceritakan sejarah Keraton Kasunanan Surakarta.",
    });
    fireEvent.click(quickBtn);

    // Tunggu pesan model muncul dengan bold
    await waitFor(() => {
      const strong1745 = screen.getByText("1745");
      expect(strong1745.tagName).toBe("STRONG");
    });

    const strongPaku = screen.getByText("Pakubuwono II");
    expect(strongPaku.tagName).toBe("STRONG");

    // Rekomendasi kartu dan sumber tetap tampil
    expect(screen.getByText("Keraton Kasunanan Surakarta")).toBeInTheDocument();
    expect(screen.getByText("Info Solo")).toBeInTheDocument();
  });
});
