#include <iostream>
using namespace std;

void Array_print(int a[], int n)
{
    for (int i = 0; i < n; i++)
    {
        cout << a[i];
    }
}
int LC3738(int nums[], int n)
{
    if (n <= 2)
    {
        return n;
    }

    int best = 1, prev_len = 0, start = 0;

    for (int i = 0; i < n + 1; i++)
    {
        if (i == n || nums[i] < nums[i - 1])
        {
            int cur = i - start;
            best = max(best, cur);

            if (cur < n)
            {
                best = max(best, cur + 1);
            }

            if (prev_len)
            {
                int p = start - 1, q = start;
                int a = prev_len, b = cur;
                if (a >= 2 && nums[p - 1] <= nums[q])
                {
                    best = max(best, a + b);
                }
                if (b >= 2 && nums[p] <= nums[q + 1])
                {
                    best = max(best, a + b);
                }
            }
            prev_len = cur;
            start = i;
        }
    }

    return best;
}
int main()
{
    int n;
    cout << "Enter number of elements: ";
    cin >> n;
    cout << endl;
    int nums[n];
    for (int i = 0; i < n; i++)
    {
        cin >> nums[i];
    }
    // int s = size(nums);

    // Array_print(nums, s);
    cout << endl
         << "The length of longest non-decreasing subarray: " << LC3738(nums, n);

    return 0;
}