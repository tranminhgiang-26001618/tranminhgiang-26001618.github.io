---
muc: Bài tập 2, mục 3.4
chuong: Tổng quan về trí tuệ nhân tạo
mau: "#ff9ad5"
mau2: "#8b5cff"
thuTu: 3
tieuDe: Viết Prompt hiệu quả cho các tác vụ học tập
hoanThanh: true
tomTat: So sánh Prompt ban đầu với Prompt cải tiến qua kết quả AI trả về
mucTieu: "Thiết kế prompt ở nhiều cấp độ cho các tác vụ học tập và rút ra nguyên tắc viết prompt."
quaTrinh: "Viết ba phiên bản prompt cho mỗi tác vụ: tóm tắt bài đọc, giải thích khái niệm và tạo câu hỏi ôn tập."
sanPham: "Bộ prompt cho ba tác vụ và công thức viết prompt năm thành phần."
tepDinhKem:
  - ten: Bài làm gốc trên Google Docs
    link: "https://docs.google.com/document/d/1x9PiccwCs2VYvVszw04gVEaHbKVshdMCd_4ZdvmFP14/edit?usp=sharing"
---

**Báo cáo thực hành: phát triển kỹ năng viết prompt hiệu quả trong học tập**

## I. Mục tiêu thực hành

- **Làm chủ tư duy thiết kế câu lệnh (Prompt Engineering):** Khai thác tối đa khả năng phân tích, tổng hợp và hỗ trợ học tập của các Mô hình Ngôn ngữ Lớn (LLM) như ChatGPT.
- **Kiểm chứng sự khác biệt về chất lượng câu trả lời:** Đánh giá định tính và định lượng đầu ra của AI qua 3 cấp độ prompt (Cơ bản – Cải tiến – Nâng cao) trên 3 tác vụ học tập cốt lõi.
- **Đúc kết bộ nguyên tắc và công thức viết prompt chuẩn:** Xây dựng bộ quy tắc phục vụ nghiên cứu và ôn thi đại học hiệu quả.

## II. Thiết kế prompt và thử nghiệm trên 3 tác vụ học tập

### 1. Tác vụ 1: Tóm tắt bài đọc học thuật

**Chủ đề áp dụng:** Cơ chế hoạt động và ứng dụng của hệ thống CRISPR-Cas9 trong y sinh

#### Các phiên bản Prompt thử nghiệm:

- **Phiên bản 1 (Prompt cơ bản):** "Hãy tóm tắt bài báo khoa học về công nghệ chỉnh sửa gen CRISPR-Cas9 dưới đây: [Dán văn bản bài đọc]."
- **Phiên bản 2 (Prompt cải tiến - có cấu trúc, đối tượng, độ dài):** "Hãy tóm tắt bài đọc học thuật về công nghệ CRISPR-Cas9 dưới đây dành cho sinh viên năm nhất ngành Công nghệ Sinh học. Yêu cầu trình bày dưới dạng gạch đầu dòng gồm 4 phần: (1) Bối cảnh nghiên cứu, (2) Cơ chế phân tử cốt lõi, (3) Ứng dụng nổi bật, và (4) Hạn chế hiện tại. Giới hạn trong khoảng 250–300 từ, giữ nguyên các thuật ngữ chuyên ngành tiếng Anh quan trọng kèm giải thích ngắn gọn."
- **Phiên bản 3 (Prompt nâng cao - Role Prompting + Chain-of-Thought + Output Formatting):** "Bạn là một Giáo sư Sinh học Phân tử có 15 năm kinh nghiệm hướng dẫn sinh viên đại học đọc hiểu tài liệu khoa học. Hãy phân tích và tóm tắt bài đọc về CRISPR-Cas9 dưới đây theo từng bước suy luận: Bước 1: Xác định luận điểm trung tâm và 3 từ khóa chuyên môn quan trọng nhất. Bước 2: Tóm tắt cơ chế hoạt động theo trình tự thời gian (Nhận diện -\> Cắt DNA -\> Sửa chữa). Bước 3: Trình bày bảng tổng hợp ưu điểm, nhược điểm và tiềm năng ứng dụng lâm sàng. Bước 4: Đưa ra 2 câu hỏi gợi mở tư duy phản biện dựa trên nội dung bài đọc."

#### Bảng so sánh kết quả thử nghiệm Tác vụ 1

| Cấp độ Prompt | Đặc điểm đầu vào | Kết quả đầu ra thực tế từ AI | Đánh giá mức độ hiệu quả |
|---|---|---|---|
| Cơ bản | Chỉ có yêu cầu chung chung, thiếu ngữ cảnh và định dạng. | Tóm tắt ngắn 1 đoạn văn chung chung, trôi chảy nhưng thiếu chuyên sâu, bỏ qua nhiều thuật ngữ quan trọng. | Thấp (Cần chỉnh sửa và bổ sung nhiều). |
| Cải tiến | Rõ đối tượng (SV năm nhất), giới hạn từ (250-300), chia 4 phần rõ ràng. | Bài viết rõ ràng, gạch đầu dòng 4 phần chuẩn xác, bảo tồn thuật ngữ tiếng Anh gốc kèm giải thích. | Khá (Đáp ứng đủ tiêu chuẩn học tập cơ bản). |
| Nâng cao | Gán vai Giáo sư, định hướng suy luận 4 bước (CoT), cấu trúc bảng & câu hỏi phản biện. | Phân tích sâu sắc, có bảng so sánh lâm sàng chuyên nghiệp, đề xuất 2 câu hỏi phản biện cực kỳ chất lượng. | Xuất sắc (Tối ưu cho nghiên cứu chuyên sâu). |

![Tác vụ 1, prompt cơ bản. Ảnh minh họa, không phải ảnh chụp màn hình gốc](/tep/bai-3-tom-tat-co-ban.webp)

![Tác vụ 1, prompt nâng cao. Ảnh minh họa, không phải ảnh chụp màn hình gốc](/tep/bai-3-tom-tat-nang-cao.webp)

### 2. Tác vụ 2: Giải thích một khái niệm phức tạp

**Chủ đề áp dụng:** Cơ chế sửa chữa đứt gãy sợi đôi DNA bằng NHEJ và HDR sau khi Cas9 cắt

#### Các phiên bản Prompt thử nghiệm:

- **Phiên bản 1 (Prompt cơ bản):** "Giải thích cơ chế sửa chữa DNA NHEJ và HDR trong chỉnh sửa gen CRISPR."
- **Phiên bản 2 (Prompt cải tiến - yêu cầu so sánh, ví dụ trực quan):** "Hãy giải thích sự khác biệt giữa hai cơ chế sửa chữa đứt gãy sợi đôi DNA là NHEJ (Non-Homologous End Joining) và HDR (Homology-Directed Repair) sau khi enzyme Cas9 cắt DNA. Yêu cầu: Giải thích bằng ngôn ngữ dễ hiểu cho người mới học sinh học phân tử, sử dụng một phép ẩn dụ đời sống để minh họa, và lập bảng so sánh hai cơ chế này theo 4 tiêu chí: Khuôn mẫu DNA, Pha chu kỳ tế bào, Độ chính xác và Mục đích ứng dụng."
- **Phiên bản 3 (Prompt nâng cao - Role Prompting + Analogy + Few-Shot + Step-by-Step):** "Hãy đóng vai một giảng viên truyền cảm hứng chuyên giảng dạy Sinh học Tế bào. Hãy giải thích cơ chế NHEJ và HDR theo cấu trúc 4 bước: (1) Phép ẩn dụ trực quan (Ví dụ mẫu: Coi sợi DNA bị đứt như một đoạn đường ray tàu hỏa bị gãy; NHEJ giống như việc hàn gấp hai đầu ray lại để tàu chạy tiếp nên dễ lệch khớp, còn HDR giống như việc dùng bản thiết kế chuẩn để đúc lại đúng đoạn ray bị thiếu). (2) Phân tích cơ chế phân tử từng bước (Step-by-step) với các protein tham gia chính. (3) Bảng so sánh chi tiết NHEJ và HDR. (4) Tự kiểm tra hiểu bài: Đặt 1 tình huống giả định trong phòng thí nghiệm (muốn chèn một đoạn gen mới vào tế bào) và giải thích tại sao nhà khoa học cần thúc đẩy cơ chế nào."

#### Bảng so sánh kết quả thử nghiệm Tác vụ 2

| Cấp độ Prompt | Kỹ thuật áp dụng | Đặc điểm câu trả lời của AI | Mức độ dễ hiểu & Chính xác |
|---|---|---|---|
| Cơ bản | Không dùng kỹ thuật đặc biệt, chỉ hỏi định nghĩa. | Dùng nhiều thuật ngữ khô khan, hàn lâm, khó hình dung đối với người mới học. | Chính xác nhưng khó hiểu. |
| Cải tiến | Yêu cầu ẩn dụ đời sống + Bảng so sánh 4 tiêu chí. | Sử dụng hình ảnh minh họa sinh động, bảng so sánh đối chiếu rõ 4 tiêu chí cốt lõi. | Dễ hiểu, tính hệ thống tốt. |
| Nâng cao | Role Prompting + Analogy mẫu + Step-by-step + Tình huống thực hành. | Bài giảng sinh động, giải thích chi tiết các protein (Ku70/80, RAD51), đưa tình huống phòng thí nghiệm kích thích tư duy. | Rất dễ hiểu, chính xác tuyệt đối và mang tính thực tiễn cao. |

![Tác vụ 2, prompt cơ bản. Ảnh minh họa, không phải ảnh chụp màn hình gốc](/tep/bai-3-giai-thich-co-ban.webp)

![Tác vụ 2, prompt nâng cao. Ảnh minh họa, không phải ảnh chụp màn hình gốc](/tep/bai-3-giai-thich-nang-cao.webp)

### 3. Tác vụ 3: Tạo bộ câu hỏi ôn tập cho một chủ đề

**Chủ đề áp dụng:** Cấu trúc tế bào nhân sơ và nhân thực – Học phần Sinh học Đại cương

#### Các phiên bản Prompt thử nghiệm:

- **Phiên bản 1 (Prompt cơ bản):** "Tạo 5 câu hỏi trắc nghiệm ôn tập về tế bào nhân sơ và tế bào nhân thực."
- **Phiên bản 2 (Prompt cải tiến - phân mức độ, có đáp án và giải thích):** "Hãy tạo bộ 6 câu hỏi trắc nghiệm (4 lựa chọn A, B, C, D) để ôn tập chương Cấu trúc tế bào nhân sơ và nhân thực. Phân bổ độ khó theo thang Bloom: 2 câu Nhận biết, 2 câu Thông hiểu và 2 câu Vận dụng. Cuối bộ câu hỏi, cung cấp bảng đáp án kèm giải thích ngắn gọn lý do đúng/sai cho từng câu."
- **Phiên bản 3 (Prompt nâng cao - Role Prompting + Few-Shot Examples + Chain-of-Thought):** "Bạn là chuyên gia khảo thí ra đề thi đại học môn Sinh học. Hãy biên soạn 5 câu hỏi trắc nghiệm đánh giá năng lực tư duy về sự khác biệt giữa tế bào nhân sơ và nhân thực, tuân thủ định dạng và độ sâu như ví dụ mẫu sau:<br>[Ví dụ mẫu: Câu hỏi: Khi xử lý một mẫu tế bào bằng thuốc ức chế đặc hiệu ribosome 70S, quá trình tổng hợp protein ở bào quan nào của tế bào thực vật cũng bị ảnh hưởng tương tự như ở vi khuẩn? A. Lưới nội chất hạt B. Ti thể và lục lạp C. Bộ máy Golgi D. Nhân tế bào -\> Đáp án: B. Giải thích: Theo thuyết nội cộng sinh, ti thể và lục lạp ở tế bào nhân thực chứa ribosome 70S giống vi khuẩn.]<br>Yêu cầu: Mỗi câu hỏi mới phải gắn với một tình huống thực nghiệm hoặc bệnh lý; sau mỗi câu hỏi hãy trình bày phần 'Phân tích suy luận đáp án' từng bước để sinh viên hiểu rõ bẫy tư duy."

#### Bảng so sánh kết quả thử nghiệm Tác vụ 3

| Cấp độ Prompt | Ràng buộc & Kỹ thuật | Chất lượng bộ câu hỏi tạo ra | Giá trị ôn thi thực tế |
|---|---|---|---|
| Cơ bản | Chỉ nêu số lượng câu hỏi và chủ đề. | Câu hỏi quá đơn giản, mang tính học vẹt (định nghĩa), không có đáp án hoặc đáp án không giải thích. | Thấp (Chỉ dùng kiểm tra trí nhớ ngắn hạn). |
| Cải tiến | Phân chia thang Bloom + Bảng đáp án & giải thích. | Đề thi phân hóa rõ ràng, đáp án có giải thích giúp hiểu lý do đúng/sai. | Khá (Tốt cho việc tự kiểm tra kiến thức). |
| Nâng cao | Chuyên gia khảo thí + Few-Shot + Tình huống thực nghiệm + Phân tích bẫy tư duy. | Câu hỏi mang tính ứng dụng thực tế cao, phân tích sâu các bẫy tư duy và lý giải bằng thuyết sinh học. | Xuất sắc (Tối ưu cho ôn thi đại học và đánh giá năng lực). |

![Tác vụ 3, prompt cơ bản. Ảnh minh họa, không phải ảnh chụp màn hình gốc](/tep/bai-3-cau-hoi-co-ban.webp)

![Tác vụ 3, prompt nâng cao. Ảnh minh họa, không phải ảnh chụp màn hình gốc](/tep/bai-3-cau-hoi-nang-cao.webp)

## III. Bảng tổng hợp so sánh hiệu quả các cấp độ prompt

| Tiêu chí đánh giá | Prompt cơ bản | Prompt cải tiến | Prompt nâng cao |
|---|---|---|---|
| **Mức độ cụ thể của ngữ cảnh** | Rất thấp (Rõ ràng thiếu thông tin định hướng) | Trung bình (Đã xác định đối tượng & mục tiêu) | Rất cao (Ngữ cảnh chi tiết, đóng vai chuyên gia) |
| **Tính cấu trúc của đầu ra** | Tự do, ngẫu nhiên, dạng văn bản liền khối | Có cấu trúc (Gạch đầu dòng, danh sách) | Cấu trúc chặt chẽ (Bảng biểu, phân bước, CoT) |
| **Độ chính xác học thuật** | Chung chung, dễ mắc lỗi ảo giác (hallucination) | Chính xác, giữ đúng thuật ngữ chuyên ngành | Chính xác cao, có phân tích cơ chế sâu sát |
| **Kích thích tư duy phản biện** | Không có | Mức độ trung bình qua các câu hỏi so sánh | Rất cao (Đề xuất câu hỏi mở, phân tích bẫy tư duy) |
| **Thời gian cần chỉnh sửa lại** | Tốn nhiều thời gian prompt lại và viết lại | Ít thời gian, chỉ cần tinh chỉnh nhỏ | Gần như sử dụng được ngay lập tức |

## IV. Phân tích nguyên nhân tạo nên sự khác biệt về hiệu quả

1. **Giảm thiểu tính mơ hồ và thu hẹp không gian xác suất (Context & Constraints):** Khi cung cấp ngữ cảnh cụ thể và các ràng buộc rõ ràng (như độ dài, đối tượng độc giả, cấu trúc định dạng), mô hình LLM sẽ giới hạn không gian tìm kiếm từ vựng, từ đó tập trung vào chính xác trường kiến thức ngành Công nghệ Sinh học thay vì đưa ra các câu trả lời chung chung.
2. **Tác động của Gán vai (Role Prompting):** Yêu cầu AI đóng vai một "Giáo sư Sinh học Phân tử" hay "Chuyên gia khảo thí" kích hoạt các cụm không gian tri thức chuyên sâu và giọng văn học thuật phù hợp, giúp câu trả lời mang tính chuyên môn cao và có góc nhìn sư phạm sắc bén hơn.
3. **Sức mạnh của Chuỗi suy luận (Chain-of-Thought - CoT):** Buộc mô hình phải tư duy qua từng bước (Bước 1 -\> Bước 2 -\> Bước 3) giúp giảm thiểu sai sót logic, đảm bảo các chi tiết phức tạp (như các bước cắt DNA và sửa chữa gen) được giải thích tuần tự, chính xác và đầy đủ.
4. **Hiệu quả của Ví dụ mẫu (Few-Shot Prompting):** Đưa ra ví dụ mẫu chuẩn (như câu hỏi trắc nghiệm mẫu có phân tích bẫy tư duy) giúp mô hình học tức thì (in-context learning) định dạng và mức độ sâu sắc mong muốn, từ đó tạo ra kết quả đầu ra đồng nhất với tiêu chuẩn đặt ra.

## V. Tổng hợp các nguyên tắc và mẹo viết prompt hiệu quả trong học tập

### 1. Công thức vàng 5 thành phần (R-C-T-F-C)

- **Role (Vai trò):** Xác định rõ vai trò AI cần đảm nhận (VD: Giảng viên Sinh học tế bào, Chuyên gia khảo thí).
- **Context (Ngữ cảnh/Trình độ):** Cung cấp bối cảnh học tập và đối tượng người đọc (VD: Sinh viên năm nhất ngành Công nghệ Sinh học).
- **Task (Nhiệm vụ cụ thể):** Đề ra hành động rõ ràng (VD: Tóm tắt bài báo, giải thích cơ chế, tạo bộ đề thi).
- **Format (Định dạng đầu ra):** Quy định kiểu trình bày (VD: Bảng so sánh, gạch đầu dòng 4 phần, danh sách từng bước).
- **Constraints (Ràng buộc/Ví dụ mẫu):** Nêu rõ hạn chế từ ngữ, thuật ngữ cần giữ nguyên hoặc đưa ví dụ mẫu (Few-shot).

### 2. 5 mẹo thực chiến khi dùng AI học đại học

1. **Chia nhỏ tác vụ phức tạp thành chuỗi hội thoại nhiều bước (Prompt Chaining):** Không bắt AI làm mọi thứ trong một câu lệnh; hãy chia thành các bước: Đọc hiểu -\> Tóm tắt -\> Đặt câu hỏi -\> Đánh giá.
2. **Luôn yêu cầu AI giải thích "tại sao" và đưa ví dụ phản chứng:** Tránh chỉ hỏi đáp án cuối cùng; yêu cầu AI giải thích logic đằng sau và chỉ ra các lỗi sai thường gặp.
3. **Dùng AI như người phản biện:** Yêu cầu AI đóng vai giảng viên phản biện bài viết hoặc đặt các câu hỏi vặn lại để phát triển tư duy phản biện.
4. **Kiểm chứng chéo thuật ngữ chuyên ngành:** Đối chiếu thông tin AI đưa ra với giáo trình gốc và tài liệu chuẩn để tránh rủi ro hallucination (bịa đặt kiến thức).
5. **Lưu trữ bộ mẫu prompt hiệu quả:** Xây dựng thư viện prompt cá nhân theo từng nhóm học phần (Sinh học đại cương, Sinh học phân tử) để tái sử dụng lâu dài.
