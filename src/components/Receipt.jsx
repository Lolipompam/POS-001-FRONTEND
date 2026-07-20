// ใบเสร็จหลังชำระเงินสำเร็จ
export default function Receipt({ order }) {
  return (
    <div className="receipt">
      <div className="receipt-check">✅</div>
      <h2>ชำระเงินสำเร็จ</h2>
      <div className="receipt-meta">
        <span>เลขที่ออเดอร์</span><span>{order.id}</span>
      </div>
      <div className="receipt-meta">
        <span>พนักงาน</span><span>{order.cashier.name}</span>
      </div>
      <div className="receipt-meta">
        <span>Transaction</span><span>{order.payment.transactionId}</span>
      </div>

      <div className="receipt-items">
        {order.items.map((i) => (
          <div className="receipt-line" key={i.id}>
            <span>{i.name} × {i.qty}</span>
            <span>฿{i.subtotal}</span>
          </div>
        ))}
      </div>

      <div className="receipt-total">
        <span>รวมทั้งหมด</span><span>฿{order.total}</span>
      </div>
      <div className="receipt-points">ได้รับ ⭐ {order.earnedPoints} แต้ม</div>
    </div>
  );
}
