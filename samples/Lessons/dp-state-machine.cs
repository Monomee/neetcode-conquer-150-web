namespace Lessons;

public static class StateMachine
{
    #region fee
    // mua bán bao nhiêu lần cũng được, mỗi lần bán mất fee
    public static int MaxProfit(int[] prices, int fee)
    {
        int free = 0;          // tiền khi không cầm cổ phiếu
        int hold = -prices[0]; // tiền khi đang cầm //# start
        for (int i = 1; i < prices.Length; i++)
        {
            int price = prices[i];
            int newFree = Math.Max(free, hold + price - fee); // bán
            int newHold = Math.Max(hold, free - price);       // mua
            (free, hold) = (newFree, newHold); //# day
        }
        return free; //# done
    }
    #endregion
}

public static class StateMachineMistakes
{
    private static int Run(int[] prices, int fee, int hold)
    {
        int free = 0;
        foreach (int price in prices)
            (free, hold) = (Math.Max(free, hold + price - fee), Math.Max(hold, free - price));
        return free;
    }

    public static int StartWrong(int[] prices, int fee)
    {
        #region start-wrong
        // có sẵn cổ phiếu mà chưa trả đồng nào
        int hold = 0;
        #endregion
        return Run(prices, fee, hold);
    }

    public static int MinWrong(int[] prices, int fee)
    {
        #region min-wrong
        // int.MinValue + price - fee có thể tràn thành số dương
        int hold = int.MinValue;
        #endregion
        return Run(prices, fee, hold);
    }

    public static int MinRight(int[] prices, int fee)
    {
        #region min-right
        // vẫn rất âm, mà còn chỗ để trừ tiếp
        int hold = int.MinValue / 2;
        #endregion
        return Run(prices, fee, hold);
    }
}
