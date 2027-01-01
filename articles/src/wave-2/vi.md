<!--
Language: vi
Suggested slug: thieu-hut-ky-su-ha-tang-ai-2027-nvidia-nca-aiio-amd
SEO title: Vì sao thiếu kỹ sư hạ tầng AI sẽ là nút thắt của trung tâm dữ liệu năm 2027
Meta description: Các cụm GPU ngày càng dày đặc và khó vận hành, trong khi số kỹ sư có thể vận hành chúng không theo kịp. Vì sao nhân lực sẽ trở thành nút thắt chính của trung tâm dữ liệu năm 2027, và vì sao thị trường cần các chuẩn chứng chỉ như NVIDIA NCA-AIIO và các lộ trình của AMD.
Tags: ai, datacenter, gpu, career
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Vì sao tình trạng thiếu kỹ sư hạ tầng AI sẽ trở thành nút thắt chính của trung tâm dữ liệu năm 2027

*ASG Academy*

## Trả lời ngắn

Suốt nhiều năm, ngành AI tranh luận về chip, điện năng và vốn. Những giới hạn đó là có thật, nhưng mỗi GPU được giao vẫn phải có người lắp đặt, cấp điện, làm mát, kết nối mạng và duy trì hoạt động. Và số người làm được việc đó không đủ.

Phần cứng ngày càng dày đặc hơn. Một tủ rack doanh nghiệp tiêu chuẩn được thiết kế cho khoảng 8 kW và làm mát bằng không khí. Một tủ rack NVIDIA GB200 NVL72 làm mát bằng chất lỏng, với 72 GPU, tiêu thụ hơn 120 kW và nặng khoảng 1,4 tấn. Mỗi bước nhảy về mật độ lại đòi hỏi nhiều hơn ở đội ngũ vận hành phòng máy.

Quan điểm của chúng tôi: năm 2027, tình trạng thiếu kỹ sư hạ tầng AI nhiều khả năng sẽ trở thành nút thắt chính của các trung tâm dữ liệu. Và một thị trường phụ thuộc vào một kỹ năng cần có cách chung để định nghĩa và đo lường kỹ năng đó. Đó là vai trò của các chuẩn chứng chỉ, cả loại gắn với nhà cung cấp như NVIDIA NCA-AIIO và các lộ trình hạ tầng AI của AMD, lẫn loại trung lập được xây dựng trên những nền tảng mà mọi hệ thống đều dùng chung.

## Nút thắt đang chuyển từ phần cứng sang con người

Có một thời, thứ khan hiếm nhất trong AI chính là bộ tăng tốc. Câu chuyện khi đó xoay quanh phân bổ, thời gian chờ và lịch giao hàng. Sau đó sự chú ý chuyển sang điện năng: đấu nối lưới điện, trạm biến áp và số megawatt cho mỗi địa điểm. Tiếp theo là vốn, và rất nhiều vốn.

Mỗi giới hạn đó đều có thể được nới bớt, ít nhất một phần, bằng tiền và thời gian. Có thể đặt hàng phần cứng sớm hơn. Có thể ký hợp đồng điện. Có thể gọi vốn.

Với con người thì không như vậy. Một kỹ sư hiểu cụm GPU, hạ tầng cơ điện xung quanh và mạng kết nối giữa chúng cần nhiều năm để trưởng thành. Kinh nghiệm đó không thể đặt hàng.

Vì thế nút thắt dịch chuyển. Khi ngày càng nhiều công suất đi vào hoạt động, yếu tố giới hạn chuyển sang những người có thể đưa nó lên, giữ nó ổn định và sửa khi có sự cố. Tủ rack có thể được giao đến nơi mà vẫn phải chờ một đội ngũ biết phải làm gì với chúng.

> "Ngành này đo tiến bộ bằng gigawatt và GPU, và tôi hiểu vì sao. Nhưng năng lực tính toán chỉ thực sự tồn tại khi có người biết cách vận hành nó. Tôi tin rằng sự thiếu hụt định hình thời đại này sẽ là nhân lực: những người có thể biến phần cứng đã giao thành năng lực tính toán đáng tin cậy ở quy mô toàn cầu. Vì vậy giáo dục phải nằm ở trung tâm câu chuyện về hạ tầng AI, chứ không phải ở bên lề."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Vì sao tủ rack dày đặc hơn làm khoảng cách kỹ năng rộng thêm

Phòng máy đã thay đổi rất nhanh:

| | Tủ rack doanh nghiệp tiêu chuẩn | Tủ rack NVIDIA GB200 NVL72 |
|---|---|---|
| Công suất mỗi tủ | Khoảng 8 kW | Hơn 120 kW |
| Làm mát | Không khí | Chất lỏng |
| GPU | Máy chủ đa dụng | 72 GPU |
| Trọng lượng | Tải máy chủ thông thường | Khoảng 1,4 tấn |

Hãy đọc bảng này như một thay đổi trong công việc, không chỉ trong thiết bị.

Ở mức 8 kW, làm mát bằng không khí và tải sàn thông thường là đủ. Ở mức hơn 120 kW, tủ rack được làm mát bằng chất lỏng, kéo theo vòng tuần hoàn chất làm mát, giám sát lưu lượng và nhiệt độ, cùng việc xử lý rò rỉ vào vận hành hằng ngày. Với trọng lượng khoảng 1,4 tấn, tải trọng sàn và lối đưa thiết bị vào phòng máy cũng trở nên quan trọng.

Mạng cũng thay đổi. Bên trong tủ rack NVL72, NVLink kết nối cả 72 GPU, còn giữa các tủ rack, cụm máy dùng InfiniBand hoặc Ethernet với RoCEv2. Huấn luyện phân tán mang tính đồng bộ, nên chỉ một liên kết suy giảm cũng có thể khiến nhiều GPU vẫn khỏe mạnh phải chờ.

Gộp lại, vai trò này giờ bao trùm cả hạ tầng cơ điện, hệ thống và mạng. Người chỉ biết một trong các mảng đó sẽ hiểu sai vấn đề bắt nguồn từ mảng khác. Chính sự kết hợp ấy là thứ khó tuyển, trong khi lộ trình phần cứng vẫn tiếp tục nâng chuẩn.

## Thị trường trả bao nhiêu cho những kỹ năng này

Mức lương cho thấy nhà tuyển dụng coi trọng một kỹ năng đến đâu. Số liệu tại Mỹ từ Levels.fyi, tổng thu nhập trung vị tính đến tháng 12 năm 2026:

| Vị trí | Tổng thu nhập trung vị (Mỹ) |
|---|---|
| Infrastructure Engineer | $146K |
| Data Center Design Engineer | $180K |
| Site Reliability Engineer (SRE) | $210K |

Tổng thu nhập gồm lương cơ bản, cổ phiếu và thưởng, nên khác với lương cơ bản. Con số còn thay đổi theo địa điểm, nhà tuyển dụng và cấp bậc, và số liệu ở Mỹ không phản ánh các thị trường khác.

Những vị trí kết hợp hạ tầng, độ tin cậy và hiểu biết về trung tâm dữ liệu được trả lương cao, một dấu hiệu cho thấy nhà tuyển dụng đang cạnh tranh để giành một nhóm người có hạn.

## Vì sao thị trường cần chuẩn chứng chỉ

Trong một nghề còn non trẻ và phát triển nhanh, nhà tuyển dụng và ứng viên thường thiếu một ngôn ngữ chung. Cùng một chức danh có thể mang nghĩa khác nhau ở nhà cung cấp đám mây và ở đơn vị cho thuê chỗ đặt máy chủ, còn ứng viên có kinh nghiệm thật đôi khi không có cách đơn giản để chứng minh điều đó.

Chuẩn chứng chỉ giúp giải quyết vấn đề này theo ba cách.

### Một định nghĩa chung về nghề

Một đề cương thi tốt cho biết nghề này thực sự bao gồm những gì. NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) là chứng chỉ cấp nhập môn với ba lĩnh vực:

| Lĩnh vực | Tỷ trọng |
|---|---|
| AI Basics (kiến thức nền về AI) | 38% |
| Infrastructure (hạ tầng) | 40% |
| Operations (vận hành) | 22% |

Ngay cả với người không bao giờ dự thi, tỷ lệ này vẫn cho thấy cấu trúc công việc: một phần kiến thức AI, phần lớn là hạ tầng (phần cứng, mở rộng quy mô, điện, làm mát, yêu cầu về địa điểm và mạng cho AI), và một phần vận hành (giám sát, bộ lập lịch, chỉ số GPU và ảo hóa).

### Một tín hiệu mà nhà tuyển dụng đọc được

Chứng chỉ không thay thế kinh nghiệm, nhưng nó cho đội tuyển dụng một điểm khởi đầu. Với người chuyển nghề từ quản trị hệ thống, mạng, DevOps hay vận hành cơ điện, tín hiệu đó có thể rất đáng giá.

### Một lộ trình cho người học

Với người mới bước vào lĩnh vực này, đề cương thi giống như một tấm bản đồ: học gì trước, dành nhiều thời gian nhất cho phần nào, và kiểm tra thế nào để biết mình đã thật sự hiểu.

## Chuẩn theo nhà cung cấp và chuẩn trung lập

Thị trường cần cả hai loại chuẩn.

**Chứng chỉ theo nhà cung cấp**, như NVIDIA NCA-AIIO và các lộ trình hạ tầng AI của AMD, kiểm tra kiến thức gắn với một hệ sinh thái cụ thể: phần cứng, ngăn xếp phần mềm và cách vận hành của hệ sinh thái đó. Chiều sâu này quan trọng, vì các cụm máy được xây trên những nền tảng cụ thể.

**Chuẩn trung lập** tập trung vào những gì mọi nền tảng đều dùng chung: điện và làm mát, mật độ tủ rack, các khái niệm mạng, giám sát và vận hành. Nhiều kỹ sư sẽ làm việc với bộ tăng tốc của hơn một nhà cung cấp trong sự nghiệp, và kiến thức nền đi theo họ.

Lộ trình của nhà cung cấp mang lại chiều sâu. Nền tảng trung lập mang lại sự linh hoạt. Cùng nhau, chúng giúp việc bước vào nghề và tuyển dụng trở nên dễ dàng hơn.

> "Tôi muốn thế hệ kỹ sư tiếp theo có một cánh cửa rõ ràng để bước vào nghề này, dù họ sống ở đâu và bắt đầu từ nền tảng nào. Các chuẩn làm điều đó thành hiện thực. Chúng cho một kỹ sư trẻ biết cần học gì, và cho ngành thấy thế nào là giỏi. Nếu muốn năng lực tính toán AI phát triển trên toàn thế giới, chúng ta phải đầu tư vào những người sẽ xây dựng và vận hành nó nghiêm túc như cách chúng ta đầu tư vào chip và điện năng."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Cách chuẩn bị: một thứ tự học thực tế

Một thứ tự đơn giản sẽ hiệu quả:

1. **Bắt đầu với kiến thức nền về AI.** Nắm chắc thuật ngữ: huấn luyện và suy luận, GPU và CPU, vòng đời AI.
2. **Dành nhiều thời gian nhất cho hạ tầng.** Đây là lĩnh vực lớn nhất của NCA-AIIO với 40%, bao gồm điện, làm mát, yêu cầu về địa điểm và mạng cho AI.
3. **Kết thúc với vận hành.** Giám sát, điều phối và bộ lập lịch, chỉ số GPU và ảo hóa.
4. **Tự kiểm tra trong điều kiện thi.** Luyện tập có tính giờ cho thấy lĩnh vực nào còn yếu. Xem lại theo từng lĩnh vực và lặp lại.
5. **Thêm góc nhìn của nhà cung cấp thứ hai.** Nếu bạn làm việc với bộ tăng tốc AMD, hoặc dự định làm, hãy học một lộ trình hạ tầng AI của AMD song song với tài liệu NVIDIA.

## Luyện tập cùng ASG Academy

[ASG Academy](https://learn.asgcompute.com) là nền tảng luyện tập thực hành về hạ tầng AI và trung tâm dữ liệu GPU. Nền tảng bao gồm:

- bài học cho cả 22 chủ đề
- 235 câu hỏi luyện tập
- 112 thẻ ghi nhớ
- một đề thi thử 50 câu trong 60 phút, chia 19/20/11 theo ba lĩnh vực của NCA-AIIO

Nền tảng cũng có lộ trình chứng chỉ hạ tầng AI của AMD, để kỹ sư làm việc với bộ tăng tốc AMD có thể chuẩn bị theo cách bài bản tương tự.

Các đội ngũ trung tâm dữ liệu và trường đại học muốn đào tạo cả nhóm có thể viết thư tới [academy@asgcompute.com](mailto:academy@asgcompute.com).

ASG Academy là tài nguyên đào tạo độc lập. ASG Academy không liên kết với NVIDIA hay AMD, cũng không được hai bên chứng thực hay tài trợ.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Thêm từ ASG Academy</h2>
  <ul>
    <li>Bắt đầu năm mới với bài viết của chúng tôi: <a href="/articles/new-year-2027/vi/">Chúc mừng năm mới 2027: bắt đầu năm bằng một bài học</a>.</li>
  </ul>
</aside>
