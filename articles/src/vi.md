<!--
Language: vi
Target platforms: Viblo, DEV.to, Medium
SEO title: Kiến trúc cụm GPU, tủ rack 120 kW và ôn thi NVIDIA NCA-AIIO
Meta description: Cụm GPU hoạt động thế nào: NVLink, InfiniBand, RoCEv2, tủ DGX H100 khoảng 40 kW, tủ GB200 NVL72 từ 120 kW, cùng kế hoạch ôn thi NVIDIA NCA-AIIO.
Tags: gpu, datacenter, nvidia, vietnamese
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Kiến trúc cụm GPU, vật lý tủ rack 120 kW và cách chuẩn bị cho NVIDIA NCA-AIIO cùng chứng chỉ hạ tầng AI của AMD

*ASG Academy*

## Trả lời ngắn

Cụm GPU là các máy chủ GPU được nối để chạy như một cỗ máy. Trong một node hoặc miền NVL, GPU trao đổi qua NVLink. Giữa các node, chúng dùng InfiniBand hoặc Ethernet RoCEv2. Huấn luyện phân tán là đồng bộ, nên job chạy theo liên kết chậm nhất.

Tủ rack doanh nghiệp thông thường thiết kế cho khoảng 8 kW, làm mát bằng gió. Một tủ chứa bốn NVIDIA DGX H100, mỗi hệ tới khoảng 10,2 kW và khoảng 130 kg, lên tới khoảng 40 kW. Tủ NVIDIA GB200 NVL72 tiêu thụ khoảng 120+ kW, làm mát bằng chất lỏng và nặng khoảng 1,4 tấn.

Kỳ thi NVIDIA NCA-AIIO gồm ba miền: nền tảng AI (38%), hạ tầng (40%), vận hành (22%). ASG Academy có đề thi thử 50 câu trong 60 phút và hướng ôn chứng chỉ AMD tại [learn.asgcompute.com](https://learn.asgcompute.com).

## Cụm GPU được ghép từ những lớp nào

Nên nhìn cụm theo lớp. Dưới cùng là node: máy chủ với nhiều GPU, CPU, bộ nhớ và card mạng. Trên đó là tủ rack, chứa các node, phần phân phối điện và thường cả switch top-of-rack. Cao hơn là fabric, mạng nối nhiều tủ thành một cụm.

Mỗi lớp hỏng theo cách riêng. Node có thể mất GPU hoặc card mạng. Tủ có thể hết điện hoặc hết khả năng làm mát. Fabric có thể nghẽn hoặc mất gói trên một liên kết. Job huấn luyện cảm nhận hết, vì các bước được đồng bộ trên toàn cụm.

Vì vậy việc hạ tầng AI nằm giữa cơ điện trung tâm dữ liệu, quản trị hệ thống và mạng. Ai chỉ thạo một mảng dễ đọc sai sự cố bắt đầu từ mảng khác.

## NVLink, InfiniBand và RoCEv2: mạng nào làm việc gì

**NVLink** nối các GPU trong một node, và trong hệ NVL thì trong một miền cấp tủ rack. Trong GB200 NVL72, NVLink nối cả 72 GPU của tủ, nên chúng trao đổi dữ liệu như một miền lớn.

**InfiniBand** và **Ethernet RoCEv2** chở lưu lượng giữa các node và giữa các tủ. Cả hai hỗ trợ RDMA: một máy ghi vào bộ nhớ máy khác mà không đi qua CPU ở mỗi lần truyền. Điều này quan trọng với all-reduce, khi mọi GPU chia sẻ gradient ở mỗi bước.

Job huấn luyện chạy theo tốc độ của liên kết chậm nhất. Nếu một sợi cáp, một cổng hay một đường qua switch bị suy giảm, các GPU phía sau nó xong muộn hơn, và các GPU còn lại chờ ở điểm đồng bộ. Hàng trăm GPU khỏe có thể ngồi không vì một liên kết lỗi.

Khi job chậm hơn dự kiến, hãy kiểm tra fabric trước khi đổ lỗi cho GPU: lỗi liên kết, truyền lại, và cổng thương lượng tốc độ thấp hơn thiết kế.

## Vật lý tủ rack: từ 8 kW lên 120+ kW

Mật độ công suất thay đổi phần còn lại của phòng máy:

| | Tủ rack doanh nghiệp thông thường | Tủ với 4x NVIDIA DGX H100 | Tủ NVIDIA GB200 NVL72 |
|---|---|---|---|
| Công suất mỗi tủ | Khoảng 8 kW | Khoảng 40 kW (4 x tới khoảng 10,2 kW) | Khoảng 120+ kW |
| Làm mát | Gió | Gió, nhưng cần lưu lượng lớn hơn nhiều | Chất lỏng |
| Khối lượng | Tải máy chủ thông thường | Khoảng 130 kg mỗi DGX H100 | Khoảng 1,4 tấn mỗi tủ |
| Mạng GPU | Ethernet thông thường | NVLink trong từng node; InfiniBand hoặc RoCEv2 giữa các node | NVLink giữa cả 72 GPU trong tủ; InfiniBand hoặc Ethernet giữa các tủ |
| Trọng tâm vận hành | Lắp máy, đi cáp, giám sát cơ bản | Sức khỏe GPU, xử lý sự cố fabric, ngân sách điện của tủ | Giám sát vòng chất lỏng, xử lý rò rỉ, tải sàn và đường đưa thiết bị vào |

### Làm mát

Gió xử lý tốt mức 8 kW, và vẫn dùng được quanh 40 kW nếu phòng máy được thiết kế cho mức đó. Ở 120+ kW mỗi tủ, gió không còn thực tế. Với làm mát chất lỏng trực tiếp lên chip, tấm lạnh trên chip đưa nhiệt qua CDU tới vòng nước của tòa nhà. Việc mới: theo dõi lưu lượng và nhiệt độ, kiểm tra rò rỉ, bảo trì CDU.

### Khối lượng và đường đưa thiết bị vào

Một DGX H100 nặng khoảng 130 kg. Một tủ GB200 NVL72 nặng khoảng 1,4 tấn. Sàn nâng cũ thường không chịu nổi tải này. Đường vào phòng máy cũng quan trọng: dốc, thang máy và ngưỡng cửa.

### Một phép tính nên làm bằng tay

Phòng máy 8 kW mỗi tủ định đặt bốn DGX H100 vào một tủ. Bốn lần 10,2 kW là 40,8 kW, khoảng năm lần mức thiết kế của tủ. Cách xử lý là đặt ít hệ hơn trên mỗi tủ, hoặc nâng cấp phân phối điện và làm mát. Tính phép này trước khi thiết bị về là kỹ năng cơ bản của nghề.

> "Khi một lần huấn luyện chậm hơn mức cần đạt, tôi không bắt đầu từ GPU. Tôi kiểm tra fabric xem có liên kết yếu không, và xem tủ có chạm giới hạn điện hoặc làm mát không. Phần lớn câu trả lời nằm ở một trong hai chỗ đó."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Chuẩn bị cho NVIDIA NCA-AIIO và chứng chỉ hạ tầng AI của AMD

NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) là chứng chỉ nhập môn, khung đề sát với công việc ở trên.

| Miền | Tỷ trọng | Nội dung |
|---|---|---|
| Kiến thức nền về AI (Essential AI Knowledge) | 38% | Nền tảng AI, ML và học sâu; huấn luyện và suy luận; GPU và CPU; vòng đời AI; ngăn xếp phần mềm NVIDIA |
| Hạ tầng | 40% | Phần cứng cho huấn luyện; mở rộng GPU; điện và làm mát; yêu cầu mặt bằng; thành phần cụm; mạng cho AI; DPU |
| Vận hành | 22% | Quản lý và giám sát; điều phối và bộ lập lịch; chỉ số GPU; ảo hóa |

Thứ tự ôn hợp lý:

1. Bắt đầu từ kiến thức nền về AI.
2. Dành nhiều thời gian nhất cho hạ tầng, miền lớn nhất (40%): điện, làm mát, yêu cầu mặt bằng và mạng cho AI.
3. Kết thúc bằng vận hành: giám sát, bộ lập lịch và chỉ số GPU.
4. Làm đề thi thử 50 câu trong 60 phút, rồi xem kết quả theo miền, đến khi miền yếu nhất không còn yếu.

ASG Academy cũng có hướng ôn chứng chỉ hạ tầng AI của AMD cho kỹ sư làm việc với bộ tăng tốc AMD.

## Thực hành với ASG Academy

[ASG Academy](https://learn.asgcompute.com) là trình luyện tập về hạ tầng AI và trung tâm dữ liệu GPU, với bài học, câu hỏi dạng đề và đề thi thử theo khung NCA-AIIO.

Đội ngũ trung tâm dữ liệu và trường đại học muốn đào tạo cả nhóm có thể viết tới [academy@asgcompute.com](mailto:academy@asgcompute.com).

ASG Academy là tài nguyên đào tạo độc lập. ASG Academy không liên kết, không được NVIDIA hay AMD chứng thực hoặc tài trợ.

## FAQ

### NVLink khác InfiniBand ở điểm nào?

NVLink nối GPU trong một node hoặc trên miền rack NVL, như cả 72 GPU trong GB200 NVL72. InfiniBand, giống Ethernet RoCEv2, nối các node và các tủ. Cả hai hỗ trợ RDMA.

### Vì sao job huấn luyện chạy theo tốc độ của liên kết chậm nhất?

Huấn luyện phân tán là đồng bộ. Các GPU trao đổi gradient và chờ nhau. Nếu một liên kết chậm hoặc mất gói, GPU phía sau tới muộn và phần còn lại của cụm phải chờ.

### Tủ GB200 NVL72 dùng bao nhiêu điện so với tủ thông thường?

Tủ rack doanh nghiệp thông thường thiết kế cho khoảng 8 kW, làm mát bằng gió. Tủ với bốn DGX H100 lên tới khoảng 40 kW. Tủ GB200 NVL72 tiêu thụ khoảng 120+ kW, làm mát bằng chất lỏng và nặng khoảng 1,4 tấn.

### Kỳ thi NVIDIA NCA-AIIO kiểm tra những gì?

Ba miền: nền tảng AI (38%), hạ tầng (40%) và vận hành (22%). Đề thi thử của ASG Academy giữ các tỷ trọng này, 50 câu trong 60 phút. ASG Academy cũng có hướng ôn chứng chỉ hạ tầng AI của AMD.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Thêm từ ASG Academy</h2>
  <ul>
    <li>Bắt đầu năm mới với bài viết của chúng tôi: <a href="/articles/new-year-2027/vi/">Chúc mừng năm mới 2027: bắt đầu năm bằng một bài học</a>.</li>
  </ul>
</aside>
